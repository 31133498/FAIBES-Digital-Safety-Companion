import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { PageLayout } from '@/components/layout/PageLayout'
import { VoiceTriggerSetup } from '@/components/voice/VoiceTriggerSetup'
import { Icon } from '@/components/ui/Icon'

/**
 * Voice Trigger Configuration Page
 * Allows users to set up voice-activated emergency alerts
 */
export function VoiceTrigger() {
  const navigate = useNavigate()

  return (
    <PageLayout>
      <div className="px-4 md:px-10 lg:px-20 flex flex-1 justify-center py-5">
        <div className="layout-content-container flex flex-col w-full max-w-[960px] flex-1">
          {/* Breadcrumb Navigation */}
          <motion.div 
            className="flex items-center gap-2 text-sm mb-6"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
          >
            <button 
              onClick={() => navigate('/settings')}
              className="text-text-charcoal/60 dark:text-text-light/60 hover:text-text-charcoal dark:hover:text-text-light transition-colors"
            >
              Settings
            </button>
            <Icon name="chevron_right" size="sm" className="text-text-charcoal/40 dark:text-text-light/40" />
            <span className="text-text-charcoal dark:text-text-light font-medium">Voice Trigger</span>
          </motion.div>

          {/* Main Content */}
          <main className="flex-1 flex justify-center py-8 sm:py-12 px-4">
            <VoiceTriggerSetup />
          </main>
        </div>
      </div>
    </PageLayout>
  )
}