'use client'

import { useCopilotAction, useCopilotReadable } from '@copilotkit/react-core'
import { useEmailStore } from '@/lib/store'
import { ComposeEmail } from '@/types/email'
import { useEffect } from 'react'

export function useCopilotActions() {
  const {
    emails,
    sentEmails,
    currentView,
    selectedEmail,
    setCurrentView,
    setSelectedEmail,
    setComposeData,
    setFilters,
    setSearchQuery,
    getFilteredEmails,
  } = useEmailStore()

  // Make current state readable to Copilot
  useCopilotReadable({
    description: 'Current email application state',
    value: {
      currentView,
      selectedEmailSubject: selectedEmail?.subject,
      selectedEmailFromName: selectedEmail?.from.name,
      selectedEmailFromEmail: selectedEmail?.from.email,
      totalEmails: emails.length,
      unreadCount: emails.filter(e => !e.isRead).length,
    },
  })

  // Action: Compose and fill email form
  useCopilotAction({
    name: 'composeEmail',
    description: 'Open compose view and fill in the email form with provided details. This action visibly fills the compose form fields. If user says "send email to this" or "email this person" while viewing an email, use the selectedEmailFromEmail as the recipient.',
    parameters: [
      {
        name: 'to',
        type: 'string',
        description: 'Recipient email address. If not provided and there is a selectedEmailFromEmail in context, use that.',
        required: false,
      },
      {
        name: 'subject',
        type: 'string',
        description: 'Email subject',
        required: true,
      },
      {
        name: 'body',
        type: 'string',
        description: 'Email body content',
        required: true,
      },
      {
        name: 'cc',
        type: 'string',
        description: 'CC email addresses (comma separated)',
        required: false,
      },
    ],
    handler: async ({ to, subject, body, cc }) => {
      // If 'to' is not provided, use the selected email's sender
      const recipient = to || (selectedEmail ? selectedEmail.from.email : '')
      
      if (!recipient) {
        return 'Please specify a recipient email address or open an email first.'
      }
      
      const composeData: ComposeEmail = {
        to: recipient,
        subject,
        body,
        cc: cc || undefined,
      }
      setComposeData(composeData)
      setCurrentView('compose')
      
      const recipientName = to ? to : (selectedEmail ? selectedEmail.from.name : recipient)
      return `Opened compose view and filled in: To: ${recipientName} (${recipient}), Subject: ${subject}`
    },
  })

  // Action: Search and filter emails
  useCopilotAction({
    name: 'searchEmails',
    description: 'Search and filter emails based on criteria. Updates the main inbox view with filtered results.',
    parameters: [
      {
        name: 'sender',
        type: 'string',
        description: 'Filter by sender email or name',
        required: false,
      },
      {
        name: 'keyword',
        type: 'string',
        description: 'Search keyword in subject or body',
        required: false,
      },
      {
        name: 'dateFrom',
        type: 'string',
        description: 'Start date in ISO format (YYYY-MM-DD)',
        required: false,
      },
      {
        name: 'dateTo',
        type: 'string',
        description: 'End date in ISO format (YYYY-MM-DD)',
        required: false,
      },
      {
        name: 'isRead',
        type: 'boolean',
        description: 'Filter by read/unread status',
        required: false,
      },
    ],
    handler: async ({ sender, keyword, dateFrom, dateTo, isRead }) => {
      const filters: any = {}
      
      if (sender) filters.sender = sender
      if (keyword) filters.keyword = keyword
      if (dateFrom) filters.dateFrom = dateFrom
      if (dateTo) filters.dateTo = dateTo
      if (isRead !== undefined) filters.isRead = isRead
      
      setFilters(filters)
      setCurrentView('inbox')
      
      const filtered = getFilteredEmails()
      
      return `Found ${filtered.length} emails matching your criteria. Inbox view updated.`
    },
  })

  // Action: Open specific email
  useCopilotAction({
    name: 'openEmail',
    description: 'Open and display a specific email in detail view. Can search by sender, subject, or other criteria.',
    parameters: [
      {
        name: 'searchCriteria',
        type: 'string',
        description: 'What to search for (sender name/email, subject keywords, etc.)',
        required: true,
      },
      {
        name: 'latest',
        type: 'boolean',
        description: 'If true, open the latest matching email',
        required: false,
      },
    ],
    handler: async ({ searchCriteria, latest = true }) => {
      const query = searchCriteria.toLowerCase()
      
      let matchingEmails = emails.filter(email =>
        email.from.email.toLowerCase().includes(query) ||
        email.from.name.toLowerCase().includes(query) ||
        email.subject.toLowerCase().includes(query)
      )
      
      if (matchingEmails.length === 0) {
        return `No emails found matching "${searchCriteria}"`
      }
      
      // Sort by date and get latest if requested
      matchingEmails.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      
      const emailToOpen = latest ? matchingEmails[0] : matchingEmails[0]
      setSelectedEmail(emailToOpen)
      
      return `Opened email from ${emailToOpen.from.name} (${emailToOpen.from.email}) - Subject: "${emailToOpen.subject}"`
    },
  })

  // Action: Navigate to view
  useCopilotAction({
    name: 'navigateToView',
    description: 'Navigate to a specific view in the application (inbox, sent, compose)',
    parameters: [
      {
        name: 'view',
        type: 'string',
        description: 'The view to navigate to: inbox, sent, or compose',
        required: true,
      },
    ],
    handler: async ({ view }) => {
      const validViews = ['inbox', 'sent', 'compose']
      
      if (!validViews.includes(view)) {
        return `Invalid view. Choose from: inbox, sent, compose`
      }
      
      setCurrentView(view as any)
      
      if (view === 'compose') {
        setComposeData({ to: '', subject: '', body: '' })
      }
      
      return `Navigated to ${view} view`
    },
  })

  // Action: Show emails from date range
  useCopilotAction({
    name: 'showEmailsFromDateRange',
    description: 'Filter and show emails from a specific date range (e.g., last 10 days, this week, etc.)',
    parameters: [
      {
        name: 'days',
        type: 'number',
        description: 'Number of days to look back from today',
        required: false,
      },
      {
        name: 'dateFrom',
        type: 'string',
        description: 'Specific start date (YYYY-MM-DD)',
        required: false,
      },
      {
        name: 'dateTo',
        type: 'string',
        description: 'Specific end date (YYYY-MM-DD)',
        required: false,
      },
    ],
    handler: async ({ days, dateFrom, dateTo }) => {
      let from = dateFrom
      let to = dateTo
      
      if (days && !from) {
        const date = new Date()
        date.setDate(date.getDate() - days)
        from = date.toISOString().split('T')[0]
        to = new Date().toISOString().split('T')[0]
      }
      
      setFilters({ dateFrom: from, dateTo: to })
      setCurrentView('inbox')
      
      const filtered = getFilteredEmails()
      
      return `Showing ${filtered.length} emails from the specified date range. Inbox updated.`
    },
  })

  // Action: Reply to current email
  useCopilotAction({
    name: 'replyToEmail',
    description: 'Reply to the currently open email. Opens compose view with pre-filled recipient and subject.',
    parameters: [
      {
        name: 'body',
        type: 'string',
        description: 'The reply message body',
        required: false,
      },
    ],
    handler: async ({ body = '' }) => {
      if (!selectedEmail) {
        return 'No email is currently open. Please open an email first.'
      }
      
      const composeData: ComposeEmail = {
        to: selectedEmail.from.email,
        subject: selectedEmail.subject.startsWith('Re:')
          ? selectedEmail.subject
          : `Re: ${selectedEmail.subject}`,
        body,
      }
      
      setComposeData(composeData)
      setCurrentView('compose')
      
      return `Opened reply to ${selectedEmail.from.name} - Subject: "${composeData.subject}"`
    },
  })

  // Action: Filter unread emails
  useCopilotAction({
    name: 'showUnreadEmails',
    description: 'Filter and show only unread emails',
    parameters: [],
    handler: async () => {
      setFilters({ isRead: false })
      setCurrentView('inbox')
      
      const filtered = getFilteredEmails()
      
      return `Showing ${filtered.length} unread emails. Inbox updated.`
    },
  })

  // Action: Clear all filters
  useCopilotAction({
    name: 'clearFilters',
    description: 'Remove all active filters and show all emails',
    parameters: [],
    handler: async () => {
      setFilters({})
      setSearchQuery('')
      setCurrentView('inbox')
      
      return `All filters cleared. Showing all ${emails.length} emails.`
    },
  })
}
