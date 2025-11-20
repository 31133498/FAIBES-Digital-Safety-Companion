import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { ContactCard } from './ContactCard'

interface Contact {
  id: string
  name: string
  relationship: string
  phone: string
  canCall: boolean
  canMessage: boolean
}

const emergencyContacts: Contact[] = [
  {
    id: '1',
    name: 'Jane Doe',
    relationship: 'Spouse',
    phone: '(555) 123-4567',
    canCall: true,
    canMessage: true
  },
  {
    id: '2',
    name: 'Dr. Smith',
    relationship: 'Doctor',
    phone: '(555) 987-6543',
    canCall: true,
    canMessage: false
  }
]

/**
 * Emergency contacts section with add functionality
 */
export function EmergencyContacts() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
    >
      <div className="flex items-center justify-between px-4 pb-3 pt-5">
        <h2 className="text-[22px] font-bold leading-tight tracking-[-0.015em] text-text-charcoal dark:text-text-light">
          Emergency Contacts
        </h2>
        <Button
          variant="secondary"
          size="sm"
          className="bg-primary/20 dark:bg-primary/10 text-text-charcoal dark:text-text-light hover:bg-primary/30 dark:hover:bg-primary/20"
        >
          Add New
        </Button>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-2">
        {emergencyContacts.map((contact, index) => (
          <ContactCard 
            key={contact.id} 
            contact={contact} 
            index={index}
          />
        ))}
      </div>
    </motion.section>
  )
}