import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'
import type { Contact, ContactFormData } from '@/types/contacts'

interface AddContactModalProps {
  isOpen: boolean
  onClose: () => void
  onSave: (contact: Omit<Contact, 'id'>) => void
}

/**
 * Modal for adding new trusted contacts
 */
export function AddContactModal({ isOpen, onClose, onSave }: AddContactModalProps) {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    phone: '',
    relationship: '',
    isPriority: false
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name || !formData.phone || !formData.relationship) return

    onSave({
      ...formData,
      avatar: undefined
    })
    
    // Reset form
    setFormData({
      name: '',
      phone: '',
      relationship: '',
      isPriority: false
    })
  }

  const handleInputChange = (field: keyof ContactFormData, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div 
            className="w-full max-w-md rounded-xl bg-card-light dark:bg-card-dark shadow-2xl"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            onClick={e => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-border-light dark:border-border-dark p-4 sm:p-6">
              <h3 className="text-lg font-bold text-text-charcoal dark:text-text-light">
                Add New Trusted Contact
              </h3>
              <motion.button 
                className="flex h-8 w-8 items-center justify-center rounded-full text-text-charcoal/70 dark:text-text-light/70 hover:bg-text-charcoal/5 dark:hover:bg-text-light/10"
                onClick={onClose}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Icon name="close" />
              </motion.button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="flex flex-col gap-6 p-4 sm:p-6">
              <div className="grid gap-4">
                {/* Name Field */}
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-text-charcoal dark:text-text-light">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={e => handleInputChange('name', e.target.value)}
                    className="w-full rounded-md border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark text-text-charcoal dark:text-text-light placeholder-text-charcoal/50 dark:placeholder-text-light/50 focus:border-primary focus:ring-primary px-3 py-2"
                    placeholder="e.g., Jane Doe"
                    required
                  />
                </div>

                {/* Phone Field */}
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-text-charcoal dark:text-text-light">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={e => handleInputChange('phone', e.target.value)}
                    className="w-full rounded-md border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark text-text-charcoal dark:text-text-light placeholder-text-charcoal/50 dark:placeholder-text-light/50 focus:border-primary focus:ring-primary px-3 py-2"
                    placeholder="+234 800 000 0000"
                    required
                  />
                </div>

                {/* Relationship Field */}
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-text-charcoal dark:text-text-light">
                    Relationship
                  </label>
                  <input
                    type="text"
                    value={formData.relationship}
                    onChange={e => handleInputChange('relationship', e.target.value)}
                    className="w-full rounded-md border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark text-text-charcoal dark:text-text-light placeholder-text-charcoal/50 dark:placeholder-text-light/50 focus:border-primary focus:ring-primary px-3 py-2"
                    placeholder="e.g., Friend, Sibling"
                    required
                  />
                </div>
              </div>

              {/* Priority Toggle */}
              <div className="flex items-center justify-between rounded-lg bg-text-charcoal/5 dark:bg-text-light/5 p-3">
                <label className="cursor-pointer text-sm font-medium text-text-charcoal dark:text-text-light">
                  Set as Emergency Priority Contact
                </label>
                <label className="relative inline-flex cursor-pointer items-center">
                  <input
                    type="checkbox"
                    checked={formData.isPriority}
                    onChange={e => handleInputChange('isPriority', e.target.checked)}
                    className="peer sr-only"
                  />
                  <div className="peer h-6 w-11 rounded-full bg-text-charcoal/20 dark:bg-text-light/20 after:absolute after:start-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:border after:border-text-charcoal/30 dark:after:border-text-light/30 after:bg-white after:transition-all after:content-[''] peer-checked:bg-primary peer-checked:after:translate-x-full peer-checked:after:border-white" />
                </label>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end gap-3 border-t border-border-light dark:border-border-dark pt-4">
                <Button
                  type="button"
                  variant="secondary"
                  onClick={onClose}
                  className="bg-text-charcoal/5 dark:bg-text-light/10 text-text-charcoal dark:text-text-light hover:bg-text-charcoal/10 dark:hover:bg-text-light/20"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="primary"
                  className="bg-primary text-white hover:bg-primary/90"
                >
                  Save Contact
                </Button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}