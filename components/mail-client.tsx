'use client'

import { useEffect, useCallback, useRef } from 'react'
import { useSession, signOut } from 'next-auth/react'
import { useEmailStore } from '@/lib/store'
import { Sidebar } from '@/components/sidebar'
import { EmailHeader } from '@/components/email-header'
import { EmailList } from '@/components/email-list'
import { EmailDetail } from '@/components/email-detail'
import { ComposeEmail } from '@/components/compose-email'
import { useCopilotActions } from '@/lib/copilot-actions'
import { CopilotSidebar } from '@copilotkit/react-ui'
import { useToast } from '@/hooks/use-toast'
import '@copilotkit/react-ui/styles.css'

export function MailClient() {
  const { data: session } = useSession()
  const { toast } = useToast()
  const currentView = useEmailStore(state => state.currentView)
  const setEmails = useEmailStore(state => state.setEmails)
  const setSentEmails = useEmailStore(state => state.setSentEmails)
  const setIsLoading = useEmailStore(state => state.setIsLoading)
  
  const fetchingRef = useRef(false)
  
  // Register Copilot actions
  useCopilotActions()
  
  const fetchEmails = useCallback(async () => {
    if (fetchingRef.current) return // Prevent concurrent fetches
    
    fetchingRef.current = true
    setIsLoading(true)
    
    try {
      // Fetch inbox
      const inboxResponse = await fetch('/api/emails?type=inbox')
      
      if (inboxResponse.status === 401) {
        const { error } = await inboxResponse.json()
        if (error?.includes('Invalid Credentials')) {
          toast({
            title: "Session Expired",
            description: "Your session has expired. Please sign in again.",
            variant: "destructive",
          })
          // Sign out and redirect to sign in page
          setTimeout(() => signOut({ callbackUrl: '/auth/signin' }), 2000)
          return
        }
      }
      
      if (inboxResponse.ok) {
        const { emails } = await inboxResponse.json()
        setEmails(emails)
      }
      
      // Fetch sent
      const sentResponse = await fetch('/api/emails?type=sent')
      if (sentResponse.ok) {
        const { emails } = await sentResponse.json()
        setSentEmails(emails)
      }
    } catch (error) {
      console.error('Error fetching emails:', error)
      toast({
        title: "Error",
        description: "Failed to fetch emails. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
      fetchingRef.current = false
    }
  }, [setEmails, setSentEmails, setIsLoading, toast])
  
  // Fetch emails on mount and set up interval
  useEffect(() => {
    if (!session) return
    
    // Initial fetch
    fetchEmails()
    
    // Set up polling for real-time sync every 30 seconds
    const interval = setInterval(() => {
      fetchEmails()
    }, 30000)
    
    return () => {
      clearInterval(interval)
    }
  }, [session?.user?.email]) // Only depend on session email to prevent re-running
  
  return (
    <>
      <div className="flex h-screen overflow-hidden">
        <Sidebar />
        
        <div className="flex-1 flex flex-col overflow-hidden md:ml-0">
          {(currentView === 'inbox' || currentView === 'sent') && <EmailHeader />}
          
          <div className="flex-1 overflow-hidden flex flex-col md:flex-row">
            {currentView === 'compose' && (
              <div className="flex-1 pt-14 md:pt-0">
                <ComposeEmail />
              </div>
            )}
            
            {currentView === 'detail' && (
              <div className="flex-1 pt-14 md:pt-0">
                <EmailDetail />
              </div>
            )}
            
            {(currentView === 'inbox' || currentView === 'sent') && (
              <>
                <div className="w-full md:w-[400px] border-r h-full">
                  <div className="h-full pt-16 pb-4 md:pt-2 md:pb-2 flex flex-col">
                    <EmailList />
                  </div>
                </div>
                <div className="hidden md:block flex-1">
                  <EmailDetail />
                </div>
              </>
            )}
          </div>
        </div>
      </div>
      
      {/* AI Assistant Sidebar */}
      <div className="copilot-sidebar-wrapper">
        <CopilotSidebar
          defaultOpen={false}
          clickOutsideToClose={true}
          instructions="You are an AI assistant that helps users manage their emails. You can compose emails, search for emails, filter by date or sender, navigate between views, and reply to emails. When the user asks you to do something, use the appropriate action to control the UI. Always confirm what you did after taking an action."
          labels={{
            title: "Email Assistant",
            initial: "Hi! I can help you manage your emails. Try asking me to:\n\n• Compose an email\n• Search for emails\n• Filter emails by date or sender\n• Open a specific email\n• Reply to an email",
          }}
        />
      </div>
    </>
  )
}
