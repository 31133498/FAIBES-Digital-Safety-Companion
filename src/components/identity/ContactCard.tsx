import { motion } from 'framer-motion'
import { Icon } from '@/components/ui/Icon'

interface Contact {
  id: string
  name: string
  relationship: string
  phone: string
  canCall: boolean
  canMessage: boolean
}

interface ContactCardProps {
  contact: Contact
  index: number
}

/**
 * Individual contact card with call/message actions
 */
export function ContactCard({ contact, index }: ContactCardProps) {
  return (
    <motion.div 
      className="p-5 bg-card-light dark:bg-card-dark rounded-lg border border-border-light dark:border-border-dark"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
      whileHover={{ 
        scale: 1.02,
        boxShadow: '0 8px 25px -8px rgba(168, 208, 230, 0.3)'
      }}
    >
      <div className="flex justify-between items-start">
        <div className="flex-1">
          <motion.p 
            className="font-semibold text-text-charcoal dark:text-text-light"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 + index * 0.1 }}
          >
            {contact.name}
          </motion.p>
          <p className="text-sm text-text-charcoal/70 dark:text-text-light/70">
            {contact.relationship}
          </p>
          <p className="text-sm mt-2 text-text-charcoal/90 dark:text-text-light/90">
            {contact.phone}
          </p>
        </div>
        
        <div className="flex gap-2">
          {contact.canCall && (
            <motion.button
              className="p-2 bg-primary/20 dark:bg-primary/10 rounded-full text-primary hover:bg-primary/30 dark:hover:bg-primary/20 transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 + index * 0.1 }}
            >
              <Icon name="call" size="sm" />
            </motion.button>
          )}
          {contact.canMessage && (
            <motion.button
              className="p-2 bg-primary/20 dark:bg-primary/10 rounded-full text-primary hover:bg-primary/30 dark:hover:bg-primary/20 transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.7 + index * 0.1 }}
            >
              <Icon name="chat" size="sm" />
            </motion.button>
          )}
        </div>
      </div>
    </motion.div>
  )
}