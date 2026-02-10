export interface Email {
  id: string
  threadId: string
  from: {
    name: string
    email: string
  }
  to: Array<{
    name: string
    email: string
  }>
  subject: string
  body: string
  snippet: string
  date: string
  isRead: boolean
  hasAttachments: boolean
  labels: string[]
  raw?: string
}

export interface EmailFilter {
  sender?: string
  dateFrom?: string
  dateTo?: string
  keyword?: string
  isRead?: boolean
  label?: string
}

export interface ComposeEmail {
  to: string
  subject: string
  body: string
  cc?: string
  bcc?: string
}

export type ViewType = 'inbox' | 'sent' | 'compose' | 'detail'

export interface AppState {
  currentView: ViewType
  selectedEmail: Email | null
  composeData: ComposeEmail | null
  filters: EmailFilter
  searchQuery: string
}
