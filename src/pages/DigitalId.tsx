import { motion } from 'framer-motion'
import { PageLayout } from '@/components/layout/PageLayout'
import { Icon } from '@/components/ui/Icon'

/**
 * Digital Identity page
 */
export function DigitalId() {
  return (
    <PageLayout>
      <div className="p-10">
        <div className="flex flex-col max-w-4xl mx-auto gap-8">
          {/* Page Header */}
          <motion.header 
            className="flex flex-col gap-4"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-text-charcoal dark:text-gray-100 text-4xl font-bold tracking-tight">
              Digital Identity
            </h1>
            <p className="text-gray-500 dark:text-gray-400 text-base font-normal">
              Manage your digital safety profile and emergency contacts.
            </p>
          </motion.header>

          {/* Coming Soon Card */}
          <motion.div 
            className="bg-white dark:bg-background-dark/50 p-8 rounded-lg shadow-card text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.4 }}
          >
            <Icon name="badge" className="text-primary mx-auto mb-4" size="lg" />
            <h2 className="text-text-charcoal dark:text-gray-200 text-2xl font-bold mb-2">
              Coming Soon
            </h2>
            <p className="text-gray-500 dark:text-gray-400">
              Your digital identity features are being developed to provide secure and comprehensive safety profiles.
            </p>
          </motion.div>
        </div>
      </div>
    </PageLayout>
  )
}