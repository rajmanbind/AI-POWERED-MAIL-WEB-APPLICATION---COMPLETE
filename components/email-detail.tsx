'use client'

import { useEmailStore } from '@/lib/store'
import { formatDate } from '@/lib/utils'
import { Button } from './ui/button'
import { ArrowLeft, Reply, Trash2 } from 'lucide-react'

export function EmailDetail() {
  const { selectedEmail, setSelectedEmail, setComposeData, setCurrentView } = useEmailStore()
  
  if (!selectedEmail) {
    return (
      <div className="flex items-center justify-center h-full text-muted-foreground">
        Select an email to read
      </div>
    )
  }
  
  const handleReply = () => {
    setComposeData({
      to: selectedEmail.from.email,
      subject: selectedEmail.subject.startsWith('Re:')
        ? selectedEmail.subject
        : `Re: ${selectedEmail.subject}`,
      body: `\n\n---\nOn ${new Date(selectedEmail.date).toLocaleString()}, ${selectedEmail.from.name} wrote:\n${selectedEmail.body}`,
    })
    setCurrentView('compose')
  }
  
  return (
    <div className="flex flex-col h-full animate-in fade-in duration-300">
      {/* Header */}
      <div className="border-b p-3 md:p-4 bg-background">
        <div className="flex items-center justify-between mb-3 md:mb-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setSelectedEmail(null)}
            className="md:flex"
          >
            <ArrowLeft className="w-4 h-4 md:mr-2" />
            <span className="hidden md:inline">Back</span>
          </Button>
          <div className="flex gap-1 md:gap-2">
            <Button variant="outline" size="sm" onClick={handleReply}>
              <Reply className="w-4 h-4 md:mr-2" />
              <span className="hidden md:inline">Reply</span>
            </Button>
            <Button variant="outline" size="sm">
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        </div>
        
        <h1 className="text-lg md:text-2xl font-bold mb-2 break-words">{selectedEmail.subject || '(No subject)'}</h1>
        
        <div className="flex flex-col md:flex-row md:items-center gap-1 md:gap-4 text-xs md:text-sm">
          <div className="truncate">
            <span className="font-semibold">{selectedEmail.from.name}</span>
            <span className="text-muted-foreground ml-2">&lt;{selectedEmail.from.email}&gt;</span>
          </div>
          <span className="text-muted-foreground">
            {new Date(selectedEmail.date).toLocaleString()}
          </span>
        </div>
        
        <div className="text-xs md:text-sm text-muted-foreground mt-1 truncate">
          To: {selectedEmail.to.map(t => t.email).join(', ')}
        </div>
      </div>
      
      {/* Body */}
      <div className="flex-1 overflow-auto p-3 md:p-6">
        <div 
          className="prose prose-sm dark:prose-invert max-w-none"
          dangerouslySetInnerHTML={{ __html: selectedEmail.body }}
        />
      </div>
    </div>
  )
}
