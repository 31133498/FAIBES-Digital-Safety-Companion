import { useState } from 'react'
import { motion } from 'framer-motion'
import { PageLayout } from '@/components/layout/PageLayout'
import { ContactCard } from '@/components/contacts/ContactCard'
import { AddContactModal } from '@/components/contacts/AddContactModal'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'
import type { Contact } from '@/types/contacts'

const mockContacts: Contact[] = [
  {
    id: '1',
    name: 'Adebayo Akintola',
    phone: '+234 801 234 5678',
    relationship: 'Spouse',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDUaFh2rncIKopQN3PBTY_LlpaYW3qrakNQJ9K8mmpkcOjOWi3OFA4hZw4mLPjd8u9kax63ci1ktaRm1ZMmOUN6bJSlJashH_BF0uILJyxG93vuriIYvVBw640qkvdV0D71WrUbajXK-MBWJ-VkKiUXEgUqYAQ6CAhferpIG4M_V6iAYVf0jJRKpdaiEuQEUCNUaT2FtqHozO08tXmJezlsRokMW-Mrfe9hqaLS2JWP6KLvzYGnfznvalrjUmM37YWfAPOcNKzh1yU',
    isPriority: false
  },
  {
    id: '2',
    name: 'Chidinma Nwosu',
    phone: '+234 908 765 4321',
    relationship: 'Friend',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAFaqxBBAr3nnszNpXcPfabU3EAaEEE5tHhU8rYggwf4jjIlwuuqcR8bbqkTw8fh9F6O4DbesURQVZ3zLxa21U4Ohwg7j7okz3PXhYA8MKb33idjYhOFC-flodslm5KJWJAgOXyLge4vPbBxxQNKyWqXoWDmuPI-bAWuZj0XWtZN_fZe94BDxMX0S-Ox6tJU9WGne5qp9xdOHRgsydX98c53lGHNDMf3J26Xgt-QPlxXCOfDcdNvkSV988fqzms3A3vvnRsP6Yzc44',
    isPriority: false
  },
  {
    id: '3',
    name: 'Fatima Bello',
    phone: '+234 703 112 2334',
    relationship: 'Parent',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuABV7gzxrgI1cLklXL2mVWdgLmgsN2GaEVhAXDcOolofjKbRrqCD6fYp7VtKLYyJwEn-fx_6H-OYFCWOt4KwUfRdg7s2z4Jr8diXoCncMiGByNNKwup68C5aWhG00qRSW4XcV2FwAorycHVA9b4rZp1zF6KZ4UDiXWpWlKl6FhUPCsm9aycSo5RNWsY45HkEoPuvIm1TNzTXtzSKY3_NE5U6J2Jt7KLVp9jko33mHq4uFlvBCaw8BeJGTjEao3lWx3t7s6xfI_jXI8',
    isPriority: true
  }
]

/**
 * Safety Network page for managing trusted contacts
 */
export function SafetyNetwork() {
  const [contacts, setContacts] = useState<Contact[]>(mockContacts)
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)

  const handleAddContact = (newContact: Omit<Contact, 'id'>) => {
    const contact: Contact = {
      ...newContact,
      id: Date.now().toString()
    }
    setContacts(prev => [...prev, contact])
    setIsAddModalOpen(false)
  }

  const handleEditContact = (id: string) => {
    console.log('Edit contact:', id)
  }

  const handleDeleteContact = (id: string) => {
    setContacts(prev => prev.filter(contact => contact.id !== id))
  }

  return (
    <PageLayout>
      <div className="flex w-full flex-1 justify-center py-8 sm:py-12">
        <div className="flex w-full max-w-6xl flex-col gap-8 px-4 sm:px-6 lg:px-8">
          {/* Page Header */}
          <motion.div 
            className="flex flex-wrap items-end justify-between gap-6"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex flex-col gap-2">
              <h1 className="text-3xl font-black tracking-tighter text-text-charcoal dark:text-text-light sm:text-4xl">
                Safety Network
              </h1>
              <p className="max-w-xl text-base text-text-charcoal/70 dark:text-text-light/70">
                Add trusted contacts who can monitor your journeys and receive alerts when you need help.
              </p>
            </div>
            
            <Button
              variant="primary"
              onClick={() => setIsAddModalOpen(true)}
              className="bg-primary text-white hover:bg-primary/90"
            >
              <Icon name="add" size="sm" className="mr-2" />
              Add New Contact
            </Button>
          </motion.div>

          {/* Contact Cards Grid */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {contacts.map((contact, index) => (
              <ContactCard
                key={contact.id}
                contact={contact}
                index={index}
                onEdit={() => handleEditContact(contact.id)}
                onDelete={() => handleDeleteContact(contact.id)}
              />
            ))}
          </div>

          {/* Privacy Notice */}
          <motion.div 
            className="mt-8 flex items-center justify-center gap-2 rounded-lg bg-text-charcoal/5 dark:bg-text-light/5 p-4 text-center text-sm text-text-charcoal/70 dark:text-text-light/70"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Icon name="lock" size="sm" />
            <p>Your Safety Network receives your location only during active journeys.</p>
          </motion.div>
        </div>
      </div>

      {/* Add Contact Modal */}
      <AddContactModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onSave={handleAddContact}
      />
    </PageLayout>
  )
}