import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { PageLayout } from '@/components/layout/PageLayout'
import { Icon } from '@/components/ui/Icon'

/**
 * Emergency Contacts page
 */
export function Contacts() {
  const navigate = useNavigate()

  return (
    <PageLayout>
      <div className="p-10">
        <div className="flex flex-col max-w-4xl mx-auto gap-8">
          {/* Breadcrumb Navigation */}
          <motion.div 
            className="flex items-center gap-2 text-sm"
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
            <span className="text-text-charcoal dark:text-text-light font-medium">Emergency Contacts</span>
          </motion.div>

          {/* Page Header */}
          <motion.header 
            className="flex flex-col gap-4"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-text-charcoal dark:text-text-light text-4xl font-bold tracking-tight">
              Emergency Contacts
            </h1>
            <p className="text-text-charcoal/70 dark:text-text-light/70 text-base font-normal">
              Manage your trusted contacts for emergency situations.
            </p>
          </motion.header>

          {/* Coming Soon Card */}
          <motion.div 
            className="bg-white dark:bg-background-dark/50 p-8 rounded-lg shadow-card text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.4 }}
          >
            <Icon name="group" className="text-primary mx-auto mb-4" size="lg" />
            <h2 className="text-text-charcoal dark:text-gray-200 text-2xl font-bold mb-2">
              Coming Soon
            </h2>
            <p className="text-gray-500 dark:text-gray-400">
              Emergency contact management features are being developed to keep your loved ones informed during your journeys.
            </p>
          </motion.div>
        </div>
      </div>
    </PageLayout>
  )
}