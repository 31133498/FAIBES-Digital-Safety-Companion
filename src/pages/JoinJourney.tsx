import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { JourneyCodeInput } from '@/components/journey/JourneyCodeInput'
import { Logo } from '@/components/ui/Logo'
import { Icon } from '@/components/ui/Icon'

/**
 * Join Journey page for group travel using journey codes
 */
export function JoinJourney() {
  const navigate = useNavigate()

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-background-light dark:bg-background-dark relative">
      {/* Navigation Header */}
      <div className="absolute top-4 left-4 z-10">
        <motion.button
          onClick={() => navigate('/journey-selection')}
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

      <div className="w-full max-w-md mx-auto">
        {/* Brand Header */}
        <motion.div 
          className="text-center mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center justify-center gap-3 mb-2">
            <Logo size="md" />
            <h1 className="text-4xl font-bold tracking-tight text-text-charcoal dark:text-text-light">
              Fáìbès
            </h1>
          </div>
          <p className="text-text-charcoal/60 dark:text-text-light/60 mt-1">
            Your safety companion
          </p>
        </motion.div>

        {/* Main Card */}
        <motion.div 
          className="bg-card-light dark:bg-card-dark p-8 sm:p-10 rounded-xl shadow-aura border border-border-light dark:border-border-dark"
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <JourneyCodeInput />
        </motion.div>
      </div>
    </div>
  )
}