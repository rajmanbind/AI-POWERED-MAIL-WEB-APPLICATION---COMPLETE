import { NextRequest, NextResponse } from 'next/server'
import { authOptions } from '@/app/api/auth/[...nextauth]/route'
import { fetchEmails, fetchSentEmails } from '@/lib/gmail'
import { getServerSession } from 'next-auth/next'

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.accessToken) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Check if there was an error refreshing the token
    if (session.error === 'RefreshAccessTokenError') {
      return NextResponse.json(
        { error: 'Invalid Credentials - Please sign in again' },
        { status: 401 }
      )
    }
    
    const { searchParams } = new URL(request.url)
    const type = searchParams.get('type') || 'inbox'
    
    let emails
    if (type === 'sent') {
      emails = await fetchSentEmails(session.accessToken)
    } else {
      emails = await fetchEmails(session.accessToken)
    }
    
    return NextResponse.json({ emails })
  } catch (error: any) {
    console.error('Error in emails API:', error)
    
    // Handle specific Gmail API errors
    if (error.message?.includes('invalid_grant') || error.message?.includes('Invalid Credentials')) {
      return NextResponse.json(
        { error: 'Invalid Credentials - Please sign in again' },
        { status: 401 }
      )
    }
    
    return NextResponse.json(
      { error: error.message || 'Failed to fetch emails' },
      { status: 500 }
    )
  }
}
