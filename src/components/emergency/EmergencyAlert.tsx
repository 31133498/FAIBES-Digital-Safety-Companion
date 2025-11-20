import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Icon } from '@/components/ui/Icon'
import { Button } from '@/components/ui/Button'

interface EmergencyAlertProps {
  isVisible: boolean
  onCancel: () => void
  onComplete: () => void
  countdown?: number
}

/**
 * Emergency alert modal with countdown timer and cancel option
 */
export function EmergencyAlert({ 
  isVisible, 
  onCancel, 
  onComplete, 
  countdown = 3 
}: EmergencyAlertProps) {
  const [timeLeft, setTimeLeft] = useState(countdown)
  const [isActive, setIsActive] = useState(false)

  useEffect(() => {
    if (isVisible && !isActive) {
      setIsActive(true)
      setTimeLeft(countdown)
    }
  }, [isVisible, countdown, isActive])

  useEffect(() => {
    if (!isActive || timeLeft <= 0) return

    const timer = setTimeout(() => {
      if (timeLeft === 1) {
        onComplete()
        setIsActive(false)
      } else {
        setTimeLeft(timeLeft - 1)
      }
    }, 1000)

    return () => clearTimeout(timer)
  }, [timeLeft, isActive, onComplete])

  const handleCancel = () => {
    setIsActive(false)
    setTimeLeft(countdown)
    onCancel()
  }

  const circumference = 2 * Math.PI * 45
  const progress = ((countdown - timeLeft) / countdown) * circumference

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {/* Background Overlay */}
          <motion.div 
            className="absolute inset-0 bg-gray-900/50 dark:bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleCancel}
          />

          {/* Modal */}
          <motion.div 
            className="relative flex w-full max-w-md flex-col items-center gap-4 rounded-xl bg-card-light dark:bg-card-dark p-8 text-center shadow-2xl border border-border-light dark:border-border-dark"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          >
            {/* Alert Icon */}
            <motion.div 
              className="flex h-16 w-16 items-center justify-center rounded-full bg-emergency/10 text-emergency mb-2"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 400 }}
            >
              <motion.div
                animate={{ 
                  scale: [1, 1.1, 1],
                  rotate: [0, -5, 5, 0]
                }}
                transition={{ 
                  duration: 0.6,
                  repeat: Infinity,
                  repeatType: 'reverse'
                }}
              >
                <Icon name="notifications_active" size="xl" />
              </motion.div>
            </motion.div>

            {/* Title */}
            <motion.h1 
              className="text-text-charcoal dark:text-text-light tracking-tight text-[28px] font-bold leading-tight"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              Sending Emergency Alert
            </motion.h1>

            {/* Description */}
            <motion.p 
              className="text-text-charcoal/80 dark:text-text-light/80 text-base font-normal leading-normal"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              Your trusted contacts will be notified in:
            </motion.p>

            {/* Countdown Timer */}
            <motion.div 
              className="relative my-6 flex h-48 w-48 items-center justify-center"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, type: 'spring', stiffness: 200 }}
            >
              <svg className="absolute inset-0 h-full w-full transform -rotate-90" viewBox="0 0 100 100">
                {/* Background Circle */}
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="transparent"
                  stroke="currentColor"
                  strokeWidth="8"
                  className="text-border-light dark:text-border-dark"
                />
                {/* Progress Circle */}
                <motion.circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="transparent"
                  stroke="currentColor"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={circumference - progress}
                  className="text-emergency"
                  initial={{ strokeDashoffset: circumference }}
                  animate={{ strokeDashoffset: circumference - progress }}
                  transition={{ duration: 0.5, ease: 'easeInOut' }}
                />
              </svg>
              
              {/* Timer Number */}
              <motion.p 
                className="text-text-charcoal dark:text-text-light text-7xl font-bold"
                key={timeLeft}
                initial={{ scale: 1.2, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 400, damping: 20 }}
              >
                {timeLeft}
              </motion.p>
            </motion.div>

            {/* Cancel Button */}
            <motion.div 
              className="flex w-full py-3 justify-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <Button
                variant="primary"
                size="lg"
                className="w-full bg-primary text-text-charcoal hover:bg-primary/90 font-bold text-lg"
                onClick={handleCancel}
              >
                Cancel Alert
              </Button>
            </motion.div>

            {/* Emergency Contacts Info */}
            <motion.div
              className="mt-2 text-xs text-text-charcoal/60 dark:text-text-light/60"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              Alert will be sent via SMS, WhatsApp & App notification
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}