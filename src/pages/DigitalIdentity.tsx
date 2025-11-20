import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { PageLayout } from '@/components/layout/PageLayout'
import { DigitalIdCard } from '@/components/identity/DigitalIdCard'
import { EmergencyContacts } from '@/components/identity/EmergencyContacts'
import { MedicalInfo } from '@/components/identity/MedicalInfo'
import { Icon } from '@/components/ui/Icon'

/**
 * Digital Identity page with QR code, emergency contacts, and medical information
 */
export function DigitalIdentity() {
  const navigate = useNavigate()

  return (
    <PageLayout>
      <div className="p-10">
        <div className="max-w-4xl mx-auto">
          {/* Breadcrumb Navigation */}
          <motion.div 
            className="flex items-center gap-2 mb-6 text-sm"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
          >
            <button 
              onClick={() => navigate('/dashboard')}
              className="text-text-charcoal/60 dark:text-text-light/60 hover:text-text-charcoal dark:hover:text-text-light transition-colors"
            >
              Dashboard
            </button>
            <Icon name="chevron_right" size="sm" className="text-text-charcoal/40 dark:text-text-light/40" />
            <span className="text-text-charcoal dark:text-text-light font-medium">Digital Identity</span>
          </motion.div>

          {/* Page Header */}
          <motion.header 
            className="flex flex-wrap justify-between gap-3 mb-8"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl font-black leading-tight tracking-[-0.033em] text-text-charcoal dark:text-text-light min-w-72">
              Digital Identity
            </h1>
          </motion.header>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column */}
            <div className="lg:col-span-2 flex flex-col gap-8">
              <DigitalIdCard />
              <EmergencyContacts />
            </div>

            {/* Right Column */}
            <div className="lg:col-span-1">
              <MedicalInfo />
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  )
}