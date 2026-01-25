'use client'

import React, { useState, useTransition } from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { InputOTP, InputOTPGroup, InputOTPSlot } from '@/components/ui/input-otp'
import { REGEXP_ONLY_DIGITS } from 'input-otp'
import { toast } from 'sonner'

type OtpDialogProps = {
  open: boolean
  setOpen: React.Dispatch<React.SetStateAction<boolean>>
  onSubmit: (otp: string) => void
}

const OtpDialog = ({ open, setOpen, onSubmit }: OtpDialogProps) => {
  const [otp, setOtp] = useState('')
  const [pending, startTransition] = useTransition()

  const handleSubmit = () => {
    startTransition(async () => {
      if (otp.length !== 4) {
        toast.error('Please enter a valid OTP', { position: 'top-center' })
        return
      }
      await onSubmit(otp)
    })
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-md space-y-4 rounded-2xl">
        <DialogHeader className="text-center space-y-2">
          <DialogTitle className="text-xl font-semibold">Verify OTP</DialogTitle>
          <DialogDescription className="text-sm text-muted-foreground">
            Enter the 4-digit code sent to your phone
          </DialogDescription>
        </DialogHeader>

        <InputOTP
          maxLength={4}
          className="w-full"
          value={otp}
          onChange={setOtp}
          pattern={REGEXP_ONLY_DIGITS}
        >
          <InputOTPGroup className=" flex items-center justify-around gap-2 w-full">
            {Array.from({ length: 4 }).map((_, index) => (
              <InputOTPSlot key={index} className="rounded-sm size-13 text-2xl" index={index} />
            ))}
          </InputOTPGroup>
        </InputOTP>

        <Button
          loading={pending}
          className="w-full text-white cursor-pointer transition-all active:scale-95 hover:scale-105  "
          disabled={otp.length !== 4 || pending}
          onClick={handleSubmit}
        >
          Confirm Code
        </Button>
      </DialogContent>
    </Dialog>
  )
}

export default OtpDialog
