import { create } from 'zustand'
import { Email, EmailFilter, ComposeEmail, ViewType } from '@/types/email'

interface EmailStore {
  // State
  emails: Email[]
  sentEmails: Email[]
  currentView: ViewType
  selectedEmail: Email | null
  composeData: ComposeEmail | null
  filters: EmailFilter
  searchQuery: string
  isLoading: boolean
  
  // Actions
  setEmails: (emails: Email[]) => void
  setSentEmails: (emails: Email[]) => void
  setCurrentView: (view: ViewType) => void
  setSelectedEmail: (email: Email | null) => void
  setComposeData: (data: ComposeEmail | null) => void
  setFilters: (filters: EmailFilter) => void
  setSearchQuery: (query: string) => void
  setIsLoading: (loading: boolean) => void
  addEmail: (email: Email) => void
  updateEmail: (id: string, updates: Partial<Email>) => void
  resetFilters: () => void
  
  // Computed getters
  getFilteredEmails: () => Email[]
}

export const useEmailStore = create<EmailStore>((set, get) => ({
  // Initial state
  emails: [],
  sentEmails: [],
  currentView: 'inbox',
  selectedEmail: null,
  composeData: null,
  filters: {},
  searchQuery: '',
  isLoading: false,
  
  // Actions
  setEmails: (emails) => set({ emails }),
  setSentEmails: (emails) => set({ sentEmails: emails }),
  setCurrentView: (view) => set({ currentView: view }),
  setSelectedEmail: (email) => set({ selectedEmail: email, currentView: email ? 'detail' : get().currentView }),
  setComposeData: (data) => set({ composeData: data, currentView: data ? 'compose' : get().currentView }),
  setFilters: (filters) => set({ filters }),
  setSearchQuery: (query) => set({ searchQuery: query }),
  setIsLoading: (loading) => set({ isLoading: loading }),
  
  addEmail: (email) => set((state) => ({
    emails: [email, ...state.emails]
  })),
  
  updateEmail: (id, updates) => set((state) => ({
    emails: state.emails.map(email =>
      email.id === id ? { ...email, ...updates } : email
    )
  })),
  
  resetFilters: () => set({ filters: {}, searchQuery: '' }),
  
  // Computed getter
  getFilteredEmails: () => {
    const { emails, filters, searchQuery } = get()
    let filtered = [...emails]
    
    // Apply filters
    if (filters.sender) {
      filtered = filtered.filter(email =>
        email.from.email.toLowerCase().includes(filters.sender!.toLowerCase())
      )
    }
    
    if (filters.dateFrom) {
      filtered = filtered.filter(email =>
        new Date(email.date) >= new Date(filters.dateFrom!)
      )
    }
    
    if (filters.dateTo) {
      filtered = filtered.filter(email =>
        new Date(email.date) <= new Date(filters.dateTo!)
      )
    }
    
    if (filters.keyword) {
      const keyword = filters.keyword.toLowerCase()
      filtered = filtered.filter(email =>
        email.subject.toLowerCase().includes(keyword) ||
        email.body.toLowerCase().includes(keyword) ||
        email.snippet.toLowerCase().includes(keyword)
      )
    }
    
    if (filters.isRead !== undefined) {
      filtered = filtered.filter(email => email.isRead === filters.isRead)
    }
    
    // Apply search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(email =>
        email.subject.toLowerCase().includes(query) ||
        email.from.email.toLowerCase().includes(query) ||
        email.from.name.toLowerCase().includes(query) ||
        email.body.toLowerCase().includes(query)
      )
    }
    
    return filtered
  }
}))
