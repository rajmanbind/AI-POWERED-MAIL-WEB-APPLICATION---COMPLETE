'use client'

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

interface SendConfirmationProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onConfirm: () => void
  to: string
  subject: string
}

export function SendConfirmation({
  open,
  onOpenChange,
  onConfirm,
  to,
  subject,
}: SendConfirmationProps) {
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Send Email?</AlertDialogTitle>
          <AlertDialogDescription className="space-y-2">
            <p>Are you sure you want to send this email?</p>
            <div className="mt-4 space-y-1 rounded-md bg-muted p-3 text-sm">
              <div>
                <span className="font-medium">To:</span>{' '}
                <span className="text-muted-foreground">{to}</span>
              </div>
              <div>
                <span className="font-medium">Subject:</span>{' '}
                <span className="text-muted-foreground">{subject}</span>
              </div>
            </div>
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={onConfirm}>
            Send Email
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
