'use client'

import { useState, useEffect } from 'react'
import { useEmailStore } from '@/lib/store'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Label } from './ui/label'
import { Textarea } from './ui/textarea'
import { SendConfirmation } from './ui/send-confirmation'
import { Send, X } from 'lucide-react'
import { useToast } from '@/hooks/use-toast'

export function ComposeEmail() {
  const { composeData, setCurrentView, setComposeData } = useEmailStore()
  const { toast } = useToast()
  
  const [to, setTo] = useState('')
  const [cc, setCc] = useState('')
  const [subject, setSubject] = useState('')
  const [body, setBody] = useState('')
  const [isSending, setIsSending] = useState(false)
  const [showConfirmation, setShowConfirmation] = useState(false)
  
  // Update form when composeData changes (AI fills it)
  useEffect(() => {
    if (composeData) {
      setTo(composeData.to || '')
      setCc(composeData.cc || '')
      setSubject(composeData.subject || '')
      setBody(composeData.body || '')
    }
  }, [composeData])
  
  const handleSendClick = () => {
    if (!to || !subject || !body) {
      toast({
        title: 'Missing fields',
        description: 'Please fill in To, Subject, and Body',
        variant: 'destructive',
      })
      return
    }
    
    // Show confirmation dialog
    setShowConfirmation(true)
  }
  
  const handleConfirmedSend = async () => {
    setShowConfirmation(false)
    setIsSending(true)
    
    try {
      const response = await fetch('/api/emails/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ to, subject, body, cc: cc || undefined }),
      })
      
      const data = await response.json()
      
      if (!response.ok) {
        throw new Error(data.error || 'Failed to send email')
      }
      
      toast({
        title: '✅ Email sent',
        description: `Email sent to ${to}`,
      })
      
      // Reset form and go back
      setTo('')
      setCc('')
      setSubject('')
      setBody('')
      setComposeData(null)
      setCurrentView('inbox')
    } catch (error: any) {
      toast({
        title: '❌ Error',
        description: error.message || 'Failed to send email. Please try again.',
        variant: 'destructive',
      })
    } finally {
      setIsSending(false)
    }
  }
  
  const handleClose = () => {
    setComposeData(null)
    setCurrentView('inbox')
  }
  
  return (
    <div className="flex flex-col h-full">
      <div className="border-b p-3 md:p-4 flex items-center justify-between bg-background">
        <h2 className="text-base md:text-lg font-semibold">New Message</h2>
        <Button variant="ghost" size="icon" onClick={handleClose}>
          <X className="w-4 h-4" />
        </Button>
      </div>
      
      <div className="flex-1 overflow-auto p-3 md:p-6">
        <div className="space-y-5 max-w-3xl mx-auto">
          <div className="space-y-2">
            <Label htmlFor="to" className="text-sm font-semibold">To <span className="text-red-500">*</span></Label>
            <Input
              id="to"
              type="email"
              placeholder="recipient@example.com"
              value={to}
              onChange={(e) => setTo(e.target.value)}
              className="bg-background border-2 focus:border-blue-500 transition-colors"
              required
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="cc" className="text-sm font-semibold">Cc <span className="text-muted-foreground text-xs">(optional)</span></Label>
            <Input
              id="cc"
              type="email"
              placeholder="cc@example.com"
              value={cc}
              onChange={(e) => setCc(e.target.value)}
              className="bg-background border-2 focus:border-blue-500 transition-colors"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="subject" className="text-sm font-semibold">Subject <span className="text-red-500">*</span></Label>
            <Input
              id="subject"
              placeholder="Enter email subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="bg-background border-2 focus:border-blue-500 transition-colors"
              required
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="body" className="text-sm font-semibold">Message <span className="text-red-500">*</span></Label>
            <Textarea
              id="body"
              placeholder="Write your message here..."
              className="min-h-[250px] md:min-h-[350px] bg-background border-2 focus:border-blue-500 transition-colors resize-none"
              value={body}
              onChange={(e) => setBody(e.target.value)}
              required
            />
          </div>
        </div>
      </div>
      
      {/* Action buttons - Fixed at bottom on mobile */}
      <div className="border-t p-3 md:p-4 bg-background sticky md:relative bottom-0 left-0 right-0 z-10">
        <div className="flex gap-2 justify-end md:justify-start">
          <Button 
            onClick={handleSendClick} 
            disabled={isSending}
            className="flex-1 md:flex-none"
          >
            <Send className="w-4 h-4 mr-2" />
            {isSending ? 'Sending...' : 'Send'}
          </Button>
          <Button 
            variant="outline" 
            onClick={handleClose}
            className="flex-1 md:flex-none"
          >
            Cancel
          </Button>
        </div>
      </div>
      
      {/* Confirmation Dialog */}
      <SendConfirmation
        open={showConfirmation}
        onOpenChange={setShowConfirmation}
        onConfirm={handleConfirmedSend}
        to={to}
        subject={subject}
      />
    </div>
  )
}
