import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'

/**
 * Journey code input component with 6-digit code entry and QR scanning
 */
export function JourneyCodeInput() {
  const navigate = useNavigate()
  const [code, setCode] = useState(['', '', '', '', '', ''])
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const inputRefs = useRef<(HTMLInputElement | null)[]>([])

  const handleInputChange = (index: number, value: string) => {
    if (value.length > 1) return
    
    const newCode = [...code]
    newCode[index] = value
    setCode(newCode)
    setError('')

    // Auto-focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus()
    }
  }

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
  }

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault()
    const pastedData = e.clipboardData.getData('text').slice(0, 6)
    const newCode = pastedData.split('').concat(Array(6).fill('')).slice(0, 6)
    setCode(newCode)
    setError('')
  }

  const handleSubmit = async () => {
    const journeyCode = code.join('')
    if (journeyCode.length !== 6) {
      setError('Please enter a complete 6-digit code')
      return
    }

    setIsLoading(true)
    
    // Simulate API call
    try {
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      // Accept any 6-digit code for demo
      navigate('/active-monitoring')
    } catch (err) {
      setError('Connection error. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleQRScan = () => {
    // TODO: Implement QR scanner
    console.log('QR Scanner opened')
  }

  return (
    <div className="text-center">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <h2 className="text-2xl font-semibold text-text-charcoal dark:text-text-light">
          Join a Journey
        </h2>
        <p className="mt-2 text-sm text-text-charcoal/60 dark:text-text-light/60">
          Enter the 6-digit code or scan the QR code from your transport service.
        </p>
      </motion.div>

      {/* Vehicle Icon */}
      <motion.div 
        className="my-8 flex justify-center text-primary"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4, type: 'spring', stiffness: 200 }}
      >
        <svg 
          className="opacity-70" 
          fill="none" 
          height="80" 
          stroke="currentColor" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          strokeWidth="1.5" 
          viewBox="0 0 24 24" 
          width="80"
        >
          <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9L2 12v9h2" />
          <path d="M7 21h4" />
          <path d="M17 21h2" />
          <circle cx="7" cy="17" r="2" />
          <circle cx="17" cy="17" r="2" />
        </svg>
      </motion.div>

      {/* Code Input */}
      <div className="mb-4">
        <div className="flex justify-center gap-2 sm:gap-3">
          {code.map((digit, index) => (
            <motion.input
              key={index}
              ref={el => inputRefs.current[index] = el}
              className="w-12 h-14 sm:w-14 sm:h-16 text-center text-2xl font-semibold bg-background-light dark:bg-background-dark border-2 border-border-light dark:border-border-dark rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-all caret-primary"
              maxLength={1}
              type="number"
              value={digit}
              onChange={e => handleInputChange(index, e.target.value)}
              onKeyDown={e => handleKeyDown(index, e)}
              onPaste={handlePaste}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + index * 0.05 }}
              whileFocus={{ scale: 1.05 }}
            />
          ))}
        </div>
      </div>

      {/* Error Message */}
      <div className="h-6 mt-2 mb-4 text-center">
        <AnimatePresence>
          {error && (
            <motion.div 
              className="flex items-center justify-center gap-2 text-emergency"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <Icon name="error_outline" size="sm" />
              <p className="text-sm font-medium">{error}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Confirm Button */}
      <Button
        variant="primary"
        size="lg"
        className="w-full mb-6"
        onClick={handleSubmit}
        disabled={isLoading || code.join('').length !== 6}
      >
        {isLoading ? 'Joining Journey...' : 'Confirm Journey'}
      </Button>

      {/* Divider */}
      <div className="flex items-center my-6">
        <div className="flex-grow border-t border-border-light dark:border-border-dark" />
        <span className="flex-shrink mx-4 text-xs text-text-charcoal/50 dark:text-text-light/50 uppercase">
          Or
        </span>
        <div className="flex-grow border-t border-border-light dark:border-border-dark" />
      </div>

      {/* QR Scanner Button */}
      <Button
        variant="secondary"
        size="lg"
        className="w-full border-2 border-primary text-primary hover:bg-primary/10"
        onClick={handleQRScan}
      >
        <Icon name="qr_code_scanner" className="mr-3" />
        Scan QR Code
      </Button>
    </div>
  )
}