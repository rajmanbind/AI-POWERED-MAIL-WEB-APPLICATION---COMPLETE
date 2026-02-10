'use client'

import { useState } from 'react'
import { useEmailStore } from '@/lib/store'
import { Button } from './ui/button'
import { Inbox, Send, PenSquare, Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'

export function Sidebar() {
  const { currentView, setCurrentView, setComposeData, emails, sentEmails } = useEmailStore()
  const [isOpen, setIsOpen] = useState(false)
  
  const unreadCount = emails.filter(e => !e.isRead).length
  
  const handleCompose = () => {
    setComposeData({ to: '', subject: '', body: '' })
    setCurrentView('compose')
    setIsOpen(false)
  }
  
  const handleNavClick = (view: 'inbox' | 'sent') => {
    setCurrentView(view)
    setIsOpen(false)
  }
  
  return (
    <>
      {/* Mobile Menu Button */}
      <Button
        variant="ghost"
        size="icon"
        className="md:hidden fixed top-4 left-4 z-50"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </Button>
      
      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/50 z-30"
          onClick={() => setIsOpen(false)}
        />
      )}
      
      {/* Sidebar */}
      <div className={cn(
        "w-64 border-r bg-muted/30 flex flex-col",
        "md:relative md:translate-x-0",
        "fixed inset-y-0 left-0 z-40 transition-transform duration-300",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}>
      <div className="p-4">
        <Button className="w-full" onClick={handleCompose}>
          <PenSquare className="w-4 h-4 mr-2" />
          Compose
        </Button>
      </div>
      
      <nav className="flex-1 px-2">
        <Button
          variant={currentView === 'inbox' ? 'secondary' : 'ghost'}
          className={cn('w-full justify-start mb-1', currentView === 'inbox' && 'bg-secondary')}
          onClick={() => handleNavClick('inbox')}
        >
          <Inbox className="w-4 h-4 mr-2" />
          Inbox
          {unreadCount > 0 && (
            <span className="ml-auto bg-blue-600 text-white text-xs px-2 py-0.5 rounded-full">
              {unreadCount}
            </span>
          )}
        </Button>
        
        <Button
          variant={currentView === 'sent' ? 'secondary' : 'ghost'}
          className={cn('w-full justify-start mb-1', currentView === 'sent' && 'bg-secondary')}
          onClick={() => handleNavClick('sent')}
        >
          <Send className="w-4 h-4 mr-2" />
          Sent
          <span className="ml-auto text-xs text-muted-foreground">
            {sentEmails.length}
          </span>
        </Button>
      </nav>
      </div>
    </>
  )
}
