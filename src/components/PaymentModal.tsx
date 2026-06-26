'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { CreditCard, DollarSign, Star, SkipForward, Heart, Zap } from 'lucide-react'
import type { PaymentPurpose } from '../spacetime_module_bindings'

interface PaymentModalProps {
  isOpen: boolean
  onClose: () => void
  onPayment: (data: {
    amountCents: bigint
    currency: string
    provider: string
    providerTxId: string
    purpose: PaymentPurpose
    submissionId: bigint
    positionId: bigint
    note: string
  }) => void
  purpose: 'skip' | 'tip' | 'spotlight'
  trackTitle?: string
  artistName?: string
  submissionId?: bigint
  positionId?: bigint
}

const PAYMENT_OPTIONS = {
  skip: {
    title: 'Skip Track',
    description: 'Skip the current track and move to the next one',
    icon: SkipForward,
    amounts: [299, 499, 999], // cents
    color: 'bg-red-600',
    defaultNote: 'Skip request'
  },
  tip: {
    title: 'Tip Artist',
    description: 'Show appreciation to the artist with a tip',
    icon: Heart,
    amounts: [199, 499, 999, 1999, 4999], // cents
    color: 'bg-green-600',
    defaultNote: 'Great music! Keep it up!'
  },
  spotlight: {
    title: 'Spotlight Request',
    description: 'Request this track to be featured in spotlight',
    icon: Star,
    amounts: [999, 1999, 4999], // cents
    color: 'bg-yellow-600',
    defaultNote: 'This track deserves spotlight!'
  }
}

export function PaymentModal({
  isOpen,
  onClose,
  onPayment,
  purpose,
  trackTitle,
  artistName,
  submissionId = BigInt(0),
  positionId = BigInt(0)
}: PaymentModalProps) {
  const [selectedAmount, setSelectedAmount] = useState<number>(0)
  const [customAmount, setCustomAmount] = useState<string>('')
  const [paymentMethod, setPaymentMethod] = useState<string>('')
  const [note, setNote] = useState<string>('')
  const [isProcessing, setIsProcessing] = useState<boolean>(false)

  const options = PAYMENT_OPTIONS[purpose]

  const formatPrice = (cents: number): string => {
    return `$${(cents / 100).toFixed(2)}`
  }

  const getPaymentAmount = (): number => {
    if (selectedAmount > 0) return selectedAmount
    const customCents = Math.round(parseFloat(customAmount || '0') * 100)
    return customCents
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    const amount = getPaymentAmount()
    if (amount < 100) { // minimum $1.00
      alert('Minimum payment amount is $1.00')
      return
    }

    if (!paymentMethod) {
      alert('Please select a payment method')
      return
    }

    setIsProcessing(true)

    try {
      // Simulate payment processing
      const mockTxId = `tx_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`

      // Map purpose to PaymentPurpose enum
      let paymentPurpose: PaymentPurpose
      switch (purpose) {
        case 'skip':
          paymentPurpose = { tag: 'Skip' }
          break
        case 'tip':
          paymentPurpose = { tag: 'Tip' }
          break
        case 'spotlight':
          paymentPurpose = { tag: 'Spotlight' }
          break
        default:
          paymentPurpose = { tag: 'Tip' }
      }

      await onPayment({
        amountCents: BigInt(amount),
        currency: 'USD',
        provider: paymentMethod,
        providerTxId: mockTxId,
        purpose: paymentPurpose,
        submissionId,
        positionId,
        note: note || options.defaultNote
      })

      // Reset form
      setSelectedAmount(0)
      setCustomAmount('')
      setPaymentMethod('')
      setNote('')
      
      onClose()
      alert(`Payment successful! ${options.title} has been processed.`)
    } catch (error) {
      console.error('Payment error:', error)
      alert('Payment failed. Please try again.')
    }

    setIsProcessing(false)
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md bg-gray-900 border-gray-700 text-white">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <options.icon className="w-6 h-6" />
            {options.title}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Track Info */}
          {trackTitle && artistName && (
            <Card className="bg-gray-800 border-gray-700">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <div className={`p-2 rounded-full ${options.color}`}>
                    <options.icon className="w-4 h-4 text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-white">{trackTitle}</h4>
                    <p className="text-gray-400 text-sm">by {artistName}</p>
                    <p className="text-gray-400 text-xs mt-1">{options.description}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Amount Selection */}
          <div className="space-y-4">
            <Label className="text-white">Select Amount</Label>
            
            {/* Preset Amounts */}
            <div className="grid grid-cols-3 gap-2">
              {options.amounts.map((amount) => (
                <Button
                  key={amount}
                  type="button"
                  variant={selectedAmount === amount ? "default" : "outline"}
                  className={selectedAmount === amount ? options.color : "border-gray-600 text-gray-300 hover:bg-gray-800"}
                  onClick={() => {
                    setSelectedAmount(amount)
                    setCustomAmount('')
                  }}
                >
                  {formatPrice(amount)}
                </Button>
              ))}
            </div>

            {/* Custom Amount */}
            <div>
              <Label htmlFor="customAmount" className="text-white text-sm">
                Custom Amount
              </Label>
              <Input
                id="customAmount"
                type="number"
                step="0.01"
                min="1.00"
                placeholder="0.00"
                value={customAmount}
                onChange={(e) => {
                  setCustomAmount(e.target.value)
                  setSelectedAmount(0)
                }}
                className="bg-gray-800 border-gray-600 text-white"
              />
            </div>

            {/* Total Display */}
            {getPaymentAmount() > 0 && (
              <div className="text-center">
                <Badge className={`${options.color} text-lg px-4 py-2`}>
                  Total: {formatPrice(getPaymentAmount())}
                </Badge>
              </div>
            )}
          </div>

          {/* Payment Method */}
          <div className="space-y-2">
            <Label className="text-white">Payment Method</Label>
            <Select onValueChange={setPaymentMethod} value={paymentMethod}>
              <SelectTrigger className="bg-gray-800 border-gray-600 text-white">
                <SelectValue placeholder="Select payment method" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="stripe">
                  <div className="flex items-center gap-2">
                    <CreditCard className="w-4 h-4" />
                    Credit/Debit Card
                  </div>
                </SelectItem>
                <SelectItem value="paypal">
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-4 h-4" />
                    PayPal
                  </div>
                </SelectItem>
                <SelectItem value="crypto">
                  <div className="flex items-center gap-2">
                    <Zap className="w-4 h-4" />
                    Crypto
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Note */}
          <div className="space-y-2">
            <Label htmlFor="note" className="text-white">
              Message (Optional)
            </Label>
            <Textarea
              id="note"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={options.defaultNote}
              className="bg-gray-800 border-gray-600 text-white"
              rows={2}
            />
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="flex-1 border-gray-600 text-gray-300 hover:bg-gray-800"
              disabled={isProcessing}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className={`flex-1 ${options.color} hover:opacity-90`}
              disabled={getPaymentAmount() < 100 || !paymentMethod || isProcessing}
            >
              {isProcessing ? 'Processing...' : `Pay ${formatPrice(getPaymentAmount())}`}
            </Button>
          </div>
        </form>

        {/* Disclaimer */}
        <div className="text-xs text-gray-500 text-center">
          <p>
            {purpose === 'skip' && 'Skip payments help prioritize your listening experience.'}
            {purpose === 'tip' && 'Tips go directly to support the artist.'}
            {purpose === 'spotlight' && 'Spotlight requests help promote exceptional tracks.'}
          </p>
          <p className="mt-1">All payments are processed securely.</p>
        </div>
      </DialogContent>
    </Dialog>
  )
}