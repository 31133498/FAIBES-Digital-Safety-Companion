import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Icon } from '@/components/ui/Icon'

interface JourneyOption {
  id: string
  title: string
  description: string
  icon: string
  route: string
  color: string
}

const journeyOptions: JourneyOption[] = [
  {
    id: 'individual',
    title: 'Start Individual Journey',
    description: 'Track your personal journey with live location sharing',
    icon: 'person',
    route: '/start-journey',
    color: 'bg-primary'
  },
  {
    id: 'group',
    title: 'Join Group Journey',
    description: 'Join a bus, shuttle, or group transport with a journey code',
    icon: 'groups',
    route: '/join-journey',
    color: 'bg-success'
  }
]

/**
 * Journey type selector for choosing between individual or group travel
 */
export function JourneyTypeSelector() {
  const navigate = useNavigate()

  return (
    <div className="space-y-4">
      <motion.div
        className="text-center mb-8"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-2xl font-bold text-text-charcoal dark:text-text-light mb-2">
          How are you traveling?
        </h2>
        <p className="text-text-charcoal/70 dark:text-text-light/70">
          Choose your journey type to get started with FAIBES safety tracking
        </p>
      </motion.div>

      {journeyOptions.map((option, index) => (
        <motion.button
          key={option.id}
          className="w-full p-6 bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark rounded-xl text-left hover:shadow-aura transition-all duration-200"
          onClick={() => navigate(option.route)}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          whileHover={{ scale: 1.02, y: -2 }}
          whileTap={{ scale: 0.98 }}
        >
          <div className="flex items-start gap-4">
            <div className={`p-3 rounded-lg ${option.color}/20`}>
              <Icon 
                name={option.icon} 
                className={`text-2xl ${option.color.replace('bg-', 'text-')}`}
              />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-text-charcoal dark:text-text-light mb-1">
                {option.title}
              </h3>
              <p className="text-text-charcoal/70 dark:text-text-light/70 text-sm">
                {option.description}
              </p>
            </div>
            <Icon 
              name="arrow_forward" 
              className="text-text-charcoal/40 dark:text-text-light/40 mt-1"
            />
          </div>
        </motion.button>
      ))}
    </div>
  )
}