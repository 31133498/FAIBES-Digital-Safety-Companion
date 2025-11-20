import { motion } from 'framer-motion'
import { Icon } from '@/components/ui/Icon'
import { Button } from '@/components/ui/Button'

interface EmergencyConfirmationProps {
  isVisible: boolean
  onClose: () => void
  contactsNotified?: number
}

/**
 * Emergency confirmation modal showing alert was sent successfully
 */
export function EmergencyConfirmation({ 
  isVisible, 
  onClose, 
  contactsNotified = 3 
}: EmergencyConfirmationProps) {
  if (!isVisible) return null

  return (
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
        onClick={onClose}
      />

      {/* Modal */}
      <motion.div 
        className="relative flex w-full max-w-md flex-col items-center gap-4 rounded-xl bg-card-light dark:bg-card-dark p-8 text-center shadow-2xl border border-border-light dark:border-border-dark"
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      >
        {/* Success Icon */}
        <motion.div 
          className="flex h-16 w-16 items-center justify-center rounded-full bg-success/10 text-success mb-2"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 400 }}
        >
          <Icon name="check_circle" size="xl" />
        </motion.div>

        {/* Title */}
        <motion.h1 
          className="text-text-charcoal dark:text-text-light tracking-tight text-[28px] font-bold leading-tight"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          Emergency Alert Sent
        </motion.h1>

        {/* Description */}
        <motion.p 
          className="text-text-charcoal/80 dark:text-text-light/80 text-base font-normal leading-normal"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          Your emergency alert has been sent to {contactsNotified} trusted contacts with your current location and status.
        </motion.p>

        {/* Status List */}
        <motion.div 
          className="w-full bg-success/5 rounded-lg p-4 mt-4"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="flex items-center gap-3 text-success text-sm">
            <Icon name="check" size="sm" />
            <span>SMS notifications sent</span>
          </div>
          <div className="flex items-center gap-3 text-success text-sm mt-2">
            <Icon name="check" size="sm" />
            <span>WhatsApp messages sent</span>
          </div>
          <div className="flex items-center gap-3 text-success text-sm mt-2">
            <Icon name="check" size="sm" />
            <span>App notifications sent</span>
          </div>
        </motion.div>

        {/* Close Button */}
        <motion.div 
          className="flex w-full py-3 justify-center mt-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Button
            variant="primary"
            size="lg"
            className="w-full bg-success text-white hover:bg-success/90 font-bold text-lg"
            onClick={onClose}
          >
            Continue Journey
          </Button>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}