import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Icon } from '@/components/ui/Icon'
import { EmergencyAlert } from './EmergencyAlert'

interface FloatingEmergencyButtonProps {
  isJourneyActive?: boolean
}

/**
 * Floating emergency button that's always accessible
 * Features enhanced visibility during active journeys
 */
export function FloatingEmergencyButton({ isJourneyActive = false }: FloatingEmergencyButtonProps) {
  const [showEmergencyAlert, setShowEmergencyAlert] = useState(false)
  const [isPressed, setIsPressed] = useState(false)

  const handleEmergencyPress = () => {
    setIsPressed(true)
    setShowEmergencyAlert(true)
    
    // Haptic feedback simulation
    if (navigator.vibrate) {
      navigator.vibrate([200, 100, 200])
    }
  }

  const handleEmergencyCancel = () => {
    setShowEmergencyAlert(false)
    setIsPressed(false)
  }

  const handleEmergencyConfirm = () => {
    setShowEmergencyAlert(false)
    setIsPressed(false)
    // Emergency alert logic would be handled here
    console.log('Emergency alert sent!')
  }

  return (
    <>
      {/* Floating Emergency Button */}
      <motion.div
        className="fixed bottom-6 right-6 z-50"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      >
        {/* Pulsing ring for active journey */}
        <AnimatePresence>
          {isJourneyActive && (
            <motion.div
              className="absolute inset-0 rounded-full bg-emergency/20"
              initial={{ scale: 1, opacity: 0.8 }}
              animate={{ scale: 1.5, opacity: 0 }}
              exit={{ scale: 1, opacity: 0 }}
              transition={{ 
                duration: 2, 
                repeat: Infinity, 
                ease: 'easeOut' 
              }}
            />
          )}
        </AnimatePresence>

        {/* Main Button */}
        <motion.button
          className={`
            relative w-16 h-16 rounded-full shadow-lg
            flex items-center justify-center
            transition-all duration-200
            ${isJourneyActive 
              ? 'bg-emergency shadow-emergency/30 shadow-2xl' 
              : 'bg-emergency/90 hover:bg-emergency'
            }
            ${isPressed ? 'scale-95' : 'hover:scale-105'}
            focus:outline-none focus:ring-4 focus:ring-emergency/30
          `}
          whileTap={{ scale: 0.9 }}
          onTouchStart={handleEmergencyPress}
          onClick={handleEmergencyPress}
          aria-label="Emergency Alert"
          role="button"
        >
          {/* Emergency Icon */}
          <motion.div
            animate={isJourneyActive ? { rotate: [0, 5, -5, 0] } : {}}
            transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 2 }}
          >
            <Icon 
              name="emergency" 
              size="lg" 
              className="text-white drop-shadow-sm" 
            />
          </motion.div>

          {/* Active Journey Indicator */}
          {isJourneyActive && (
            <motion.div
              className="absolute -top-1 -right-1 w-4 h-4 bg-success rounded-full border-2 border-white"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            >
              <motion.div
                className="w-full h-full bg-success rounded-full"
                animate={{ opacity: [1, 0.5, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              />
            </motion.div>
          )}
        </motion.button>

        {/* Quick Access Label */}
        <AnimatePresence>
          {isJourneyActive && (
            <motion.div
              className="absolute -left-32 top-1/2 -translate-y-1/2 bg-white dark:bg-gray-800 px-3 py-1 rounded-lg shadow-lg border"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ delay: 1 }}
            >
              <p className="text-xs font-medium text-gray-700 dark:text-gray-300 whitespace-nowrap">
                Journey Active
              </p>
              <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1 w-2 h-2 bg-white dark:bg-gray-800 rotate-45 border-r border-b" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Emergency Alert Modal */}
      <AnimatePresence>
        {showEmergencyAlert && (
          <EmergencyAlert
            onCancel={handleEmergencyCancel}
            onConfirm={handleEmergencyConfirm}
            isJourneyActive={isJourneyActive}
          />
        )}
      </AnimatePresence>
    </>
  )
}