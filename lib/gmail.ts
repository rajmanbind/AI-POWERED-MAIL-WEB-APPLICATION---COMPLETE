import { google } from 'googleapis'
import { Email } from '@/types/email'

export async function getGmailClient(accessToken: string) {
  const oauth2Client = new google.auth.OAuth2()
  oauth2Client.setCredentials({ access_token: accessToken })
  
  return google.gmail({ version: 'v1', auth: oauth2Client })
}

export async function fetchEmails(
  accessToken: string,
  maxResults: number = 100,
  labelIds: string[] = ['INBOX']
): Promise<Email[]> {
  try {
    const gmail = await getGmailClient(accessToken)
    
    const response = await gmail.users.messages.list({
      userId: 'me',
      maxResults,
      labelIds,
    })
    
    const messages = response.data.messages || []
    
    const emails = await Promise.all(
      messages.map(async (message) => {
        const detail = await gmail.users.messages.get({
          userId: 'me',
          id: message.id!,
          format: 'full',
        })
        
        return parseGmailMessage(detail.data)
      })
    )
    
    return emails
  } catch (error) {
    console.error('Error fetching emails:', error)
    throw error
  }
}

export async function fetchSentEmails(accessToken: string): Promise<Email[]> {
  return fetchEmails(accessToken, 100, ['SENT'])
}

export async function sendEmail(
  accessToken: string,
  to: string,
  subject: string,
  body: string,
  cc?: string,
  bcc?: string
): Promise<void> {
  try {
    const gmail = await getGmailClient(accessToken)
    
    const email = [
      `To: ${to}`,
      cc ? `Cc: ${cc}` : '',
      bcc ? `Bcc: ${bcc}` : '',
      `Subject: ${subject}`,
      'Content-Type: text/html; charset=utf-8',
      '',
      body,
    ]
      .filter(Boolean)
      .join('\n')
    
    const encodedEmail = Buffer.from(email)
      .toString('base64')
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=+$/, '')
    
    await gmail.users.messages.send({
      userId: 'me',
      requestBody: {
        raw: encodedEmail,
      },
    })
  } catch (error) {
    console.error('Error sending email:', error)
    throw error
  }
}

export async function markAsRead(accessToken: string, messageId: string): Promise<void> {
  try {
    const gmail = await getGmailClient(accessToken)
    
    await gmail.users.messages.modify({
      userId: 'me',
      id: messageId,
      requestBody: {
        removeLabelIds: ['UNREAD'],
      },
    })
  } catch (error) {
    console.error('Error marking as read:', error)
    throw error
  }
}

function parseGmailMessage(message: any): Email {
  const headers = message.payload?.headers || []
  const getHeader = (name: string) =>
    headers.find((h: any) => h.name.toLowerCase() === name.toLowerCase())?.value || ''
  
  const from = parseEmailAddress(getHeader('from'))
  const to = parseEmailAddresses(getHeader('to'))
  const subject = getHeader('subject')
  const date = getHeader('date')
  
  let body = ''
  if (message.payload?.parts) {
    const htmlPart = findPart(message.payload.parts, 'text/html')
    const textPart = findPart(message.payload.parts, 'text/plain')
    
    if (htmlPart?.body?.data) {
      body = Buffer.from(htmlPart.body.data, 'base64').toString('utf-8')
    } else if (textPart?.body?.data) {
      body = Buffer.from(textPart.body.data, 'base64').toString('utf-8')
    }
  } else if (message.payload?.body?.data) {
    body = Buffer.from(message.payload.body.data, 'base64').toString('utf-8')
  }
  
  return {
    id: message.id!,
    threadId: message.threadId!,
    from,
    to,
    subject,
    body,
    snippet: message.snippet || '',
    date: new Date(date).toISOString(),
    isRead: !message.labelIds?.includes('UNREAD'),
    hasAttachments: message.payload?.parts?.some((p: any) => p.filename) || false,
    labels: message.labelIds || [],
    raw: JSON.stringify(message),
  }
}

function findPart(parts: any[], mimeType: string): any {
  for (const part of parts) {
    if (part.mimeType === mimeType) {
      return part
    }
    if (part.parts) {
      const found = findPart(part.parts, mimeType)
      if (found) return found
    }
  }
  return null
}

function parseEmailAddress(str: string): { name: string; email: string } {
  const match = str.match(/^"?([^"<]*)"?\s*<([^>]+)>$/)
  if (match) {
    return { name: match[1].trim(), email: match[2].trim() }
  }
  return { name: str, email: str }
}

function parseEmailAddresses(str: string): Array<{ name: string; email: string }> {
  if (!str) return []
  return str.split(',').map(s => parseEmailAddress(s.trim()))
}
