'use client'

import { useEmailStore } from '@/lib/store'
import { formatDate, getEmailPreview } from '@/lib/utils'
import { Mail, MailOpen } from 'lucide-react'
import { cn } from '@/lib/utils'

export function EmailList() {
  const { currentView, getFilteredEmails, sentEmails, selectedEmail, setSelectedEmail, isLoading } = useEmailStore()
  
  // Show sent emails when in sent view, otherwise show filtered inbox emails
  const emails = currentView === 'sent' ? sentEmails : getFilteredEmails()
  
  if (currentView !== 'inbox' && currentView !== 'sent') {
    return null
  }
  
  // Show loading state
  if (isLoading && emails.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-muted-foreground">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 animate-spin rounded-full border-4 border-gray-200 border-t-blue-600" />
          <p>Loading emails...</p>
        </div>
      </div>
    )
  }
  
  // Show empty state only when not loading
  if (emails.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-muted-foreground">
        <div className="text-center">
          <Mail className="w-16 h-16 mx-auto mb-4 opacity-20" />
          <p>No emails found</p>
        </div>
      </div>
    )
  }
  
  return (
    <div className="flex flex-col h-full overflow-auto">
      {emails.map((email) => (
        <div
          key={email.id}
          className={cn(
            'border-b p-3 md:p-4 cursor-pointer hover:bg-accent transition-colors',
            !email.isRead && 'bg-blue-50 dark:bg-blue-950/20',
            selectedEmail?.id === email.id && 'bg-accent'
          )}
          onClick={() => setSelectedEmail(email)}
        >
          <div className="flex items-start justify-between gap-2 md:gap-4">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                {!email.isRead ? (
                  <Mail className="w-4 h-4 text-blue-600 flex-shrink-0" />
                ) : (
                  <MailOpen className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                )}
                <span className={cn(
                  'font-semibold truncate',
                  !email.isRead && 'text-blue-600 dark:text-blue-400'
                )}>
                  {email.from.name || email.from.email}
                </span>
              </div>
              <h3 className={cn(
                'text-xs md:text-sm mb-1 truncate',
                !email.isRead && 'font-semibold'
              )}>
                {email.subject || '(No subject)'}
              </h3>
              <p className="text-xs md:text-sm text-muted-foreground truncate">
                {getEmailPreview(email.snippet || email.body)}
              </p>
            </div>
            <div className="text-xs text-muted-foreground whitespace-nowrap">
              {formatDate(email.date)}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
