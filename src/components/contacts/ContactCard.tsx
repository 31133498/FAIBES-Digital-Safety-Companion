import { motion } from 'framer-motion'
import { Icon } from '@/components/ui/Icon'
import type { Contact } from '@/types/contacts'

interface ContactCardProps {
  contact: Contact
  index: number
  onEdit: () => void
  onDelete: () => void
}

/**
 * Individual contact card with hover actions
 */
export function ContactCard({ contact, index, onEdit, onDelete }: ContactCardProps) {
  return (
    <motion.div 
      className="group relative flex flex-col gap-4 rounded-xl border border-border-light dark:border-border-dark bg-card-light dark:bg-card-dark p-5 shadow-sm transition-all hover:shadow-lg hover:-translate-y-1"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      whileHover={{ scale: 1.02 }}
    >
      {/* Contact Info */}
      <div className="flex items-center gap-4">
        <div 
          className="h-14 w-14 shrink-0 rounded-full bg-cover bg-center bg-primary/20 flex items-center justify-center"
          style={contact.avatar ? { backgroundImage: `url(${contact.avatar})` } : {}}
        >
          {!contact.avatar && (
            <Icon name="person" className="text-primary" size="lg" />
          )}
        </div>
        <div className="flex flex-col">
          <p className="font-bold text-text-charcoal dark:text-text-light">
            {contact.name}
          </p>
          <p className="text-sm text-text-charcoal/70 dark:text-text-light/70">
            {contact.phone}
          </p>
        </div>
      </div>

      {/* Relationship & Priority */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="inline-block rounded-full bg-primary/20 px-3 py-1 text-xs font-medium text-primary">
            {contact.relationship}
          </span>
          {contact.isPriority && (
            <motion.span 
              className="inline-flex items-center gap-1.5 rounded-full bg-emergency/10 px-3 py-1 text-xs font-medium text-emergency"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2 + index * 0.1 }}
            >
              <Icon name="shield" size="sm" />
              Priority
            </motion.span>
          )}
        </div>

        {/* Action Buttons */}
        <motion.div 
          className="absolute right-4 top-4 flex items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100"
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 0, x: 0 }}
          whileHover={{ opacity: 1 }}
        >
          <motion.button
            className="flex h-8 w-8 items-center justify-center rounded-full bg-text-charcoal/5 dark:bg-text-light/10 text-text-charcoal/70 dark:text-text-light/70 hover:bg-text-charcoal/10 dark:hover:bg-text-light/20"
            onClick={onEdit}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <Icon name="edit" size="sm" />
          </motion.button>
          <motion.button
            className="flex h-8 w-8 items-center justify-center rounded-full bg-text-charcoal/5 dark:bg-text-light/10 text-text-charcoal/70 dark:text-text-light/70 hover:bg-emergency/10 hover:text-emergency"
            onClick={onDelete}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <Icon name="delete" size="sm" />
          </motion.button>
        </motion.div>
      </div>
    </motion.div>
  )
}