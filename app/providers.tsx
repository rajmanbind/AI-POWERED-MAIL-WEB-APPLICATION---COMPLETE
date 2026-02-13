'use client'

import { SessionProvider } from 'next-auth/react'
import { CopilotKit } from '@copilotkit/react-core'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useState, useEffect } from 'react'
import { useToast } from '@/hooks/use-toast'

function CopilotWrapper({ children }: { children: React.ReactNode }) {
  const { toast } = useToast()
  
  useEffect(() => {
    let hasShownError = false
    
    // Intercept console.error to catch streaming RUN_ERROR
    const originalError = console.error
    console.error = (...args: any[]) => {
      const errorStr = args.join(' ')
      
      // Catch the streaming RUN_ERROR with [object Object]
      if (errorStr.includes('RUN_ERROR') && errorStr.includes('[object Object]')) {
        if (!hasShownError) {
          hasShownError = true
          toast({
            title: '❌ AI Service Error',
            description: 'CopilotKit service unavailable. Please check your API key.',
            variant: 'destructive',
          })
        }
        return // Suppress from console
      }
      
      originalError.apply(console, args)
    }
    
    // Intercept all errors
    const handleError = (event: ErrorEvent) => {
      if (event.error && !hasShownError) {
        let errorMessage = 'An error occurred'
        
        if (typeof event.error === 'string') {
          errorMessage = event.error
        } else if (event.error.message) {
          errorMessage = event.error.message
        }
        
        if (errorMessage.includes('quota') || errorMessage.includes('API')) {
          hasShownError = true
          toast({
            title: '❌ AI Service Error',
            description: 'CopilotKit quota exceeded. Please check your account.',
            variant: 'destructive',
          })
          event.preventDefault()
        }
      }
    }
    
    const handleUnhandledRejection = (event: PromiseRejectionEvent) => {
      if (hasShownError) return
      
      let errorMessage = 'Request failed'
      
      if (event.reason) {
        if (typeof event.reason === 'string') {
          errorMessage = event.reason
        } else if (event.reason.message) {
          errorMessage = event.reason.message
        }
      }
      
      if (errorMessage === '[object Object]') {
        event.preventDefault()
        return
      }
      
      if (errorMessage.includes('quota') || errorMessage.includes('API')) {
        hasShownError = true
        toast({
          title: '❌ AI Service Unavailable',
          description: 'CopilotKit service error. Please check your API key and quota.',
          variant: 'destructive',
        })
        event.preventDefault()
      }
    }
    
    window.addEventListener('error', handleError)
    window.addEventListener('unhandledrejection', handleUnhandledRejection)
    
    return () => {
      window.removeEventListener('error', handleError)
      window.removeEventListener('unhandledrejection', handleUnhandledRejection)
      console.error = originalError
    }
  }, [toast])
  
  return (
    <CopilotKit publicApiKey={process.env.NEXT_PUBLIC_COPILOTKIT_API_KEY!}>
      {children}
    </CopilotKit>
  )
}

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => new QueryClient({
    defaultOptions: {
      queries: {
        retry: 1,
      },
    },
  }))
  
  return (
    <SessionProvider>
      <QueryClientProvider client={queryClient}>
        <CopilotWrapper>
          {children}
        </CopilotWrapper>
      </QueryClientProvider>
    </SessionProvider>
  )
}
