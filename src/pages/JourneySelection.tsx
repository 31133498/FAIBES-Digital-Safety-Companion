import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { PageLayout } from '@/components/layout/PageLayout'
import { JourneyTypeSelector } from '@/components/journey/JourneyTypeSelector'
import { Icon } from '@/components/ui/Icon'

/**
 * Journey selection page for choosing travel type
 */
export function JourneySelection() {
  const navigate = useNavigate()

  return (
    <PageLayout showSidebar={false} className="bg-background-light dark:bg-background-dark">
      {/* Navigation Header */}
      <div className="absolute top-4 left-4 z-10">
        <motion.button
          onClick={() => navigate('/dashboard')}
          className="p-3 rounded-full bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark hover:bg-text-charcoal/5 dark:hover:bg-text-light/10 transition-colors"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
        >
          <Icon name="arrow_back" className="text-text-charcoal dark:text-text-light" />
        </motion.button>
      </div>

      <div className="flex items-center justify-center min-h-screen p-4">
        <motion.div 
          className="w-full max-w-lg mx-auto space-y-6"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          <JourneyTypeSelector />
          

        </motion.div>
      </div>
    </PageLayout>
  )
}