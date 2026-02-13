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
  
  // Show loading skeleton
  if (isLoading && emails.length === 0) {
    return (
      <div className="flex flex-col h-full overflow-auto">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="border-b p-3 md:p-4 animate-pulse">
            <div className="flex items-start justify-between gap-2 md:gap-4">
              <div className="flex-1 min-w-0 space-y-2">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-gray-200 dark:bg-gray-700 rounded" />
                  <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-32" />
                </div>
                <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-3/4" />
                <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-full" />
              </div>
              <div className="w-16 h-3 bg-gray-200 dark:bg-gray-700 rounded" />
            </div>
          </div>
        ))}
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
    <div className="flex flex-col h-full overflow-auto pt-2">
      {emails.map((email, index) => (
        <div
          key={email.id}
          className={cn(
            'border-b p-3 md:p-4 cursor-pointer hover:bg-accent transition-all duration-200',
            'animate-in fade-in slide-in-from-bottom-2',
            !email.isRead && 'bg-blue-50 dark:bg-blue-950/20',
            selectedEmail?.id === email.id && 'bg-accent'
          )}
          style={{ animationDelay: `${index * 30}ms` }}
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
