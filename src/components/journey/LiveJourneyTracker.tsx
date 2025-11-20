import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Icon } from '@/components/ui/Icon'
import { Button } from '@/components/ui/Button'
import { EmergencyAlert } from '@/components/emergency/EmergencyAlert'
import { useEmergencyAlert } from '@/hooks/useEmergencyAlert'

interface JourneyData {
  status: 'active' | 'paused' | 'completed'
  currentLocation: string
  destination: string
  progress: number
  eta: string
  speed: string
  safetyNetworkCount: number
}

/**
 * Live journey tracking component with real-time updates
 */
export function LiveJourneyTracker() {
  const navigate = useNavigate()
  const { isVisible, isTriggered, triggerAlert, cancelAlert, completeAlert } = useEmergencyAlert()
  const [journeyData, setJourneyData] = useState<JourneyData>({
    status: 'active',
    currentLocation: 'Victoria Island, Lagos',
    destination: 'University of Lagos',
    progress: 35,
    eta: '25 mins',
    speed: '45 km/h',
    safetyNetworkCount: 3
  })

  const handleEmergencyAlert = () => {
    triggerAlert()
  }

  const handleEmergencyComplete = () => {
    completeAlert()
    console.log('Emergency alert sent to safety network!')
    // Navigate to emergency confirmation or stay on current page
  }

  const handleEndJourney = () => {
    // End journey and return to dashboard
    navigate('/dashboard')
  }

  return (
    <div className="space-y-6">
      {/* Journey Status Header */}
      <motion.div 
        className="bg-card-light dark:bg-card-dark p-6 rounded-xl border border-border-light dark:border-border-dark"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-3 h-3 bg-success rounded-full"></div>
              <motion.div 
                className="absolute inset-0 w-3 h-3 bg-success rounded-full"
                animate={{ scale: [1, 1.5, 1], opacity: [1, 0, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </div>
            <span className="text-success font-medium">Journey Active</span>
          </div>
          <div className="text-text-charcoal/70 dark:text-text-light/70 text-sm">
            {journeyData.safetyNetworkCount} people tracking
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <Icon name="location_on" className="text-primary" />
            <div>
              <p className="text-sm text-text-charcoal/70 dark:text-text-light/70">Current Location</p>
              <p className="font-medium text-text-charcoal dark:text-text-light">{journeyData.currentLocation}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <Icon name="flag" className="text-emergency" />
            <div>
              <p className="text-sm text-text-charcoal/70 dark:text-text-light/70">Destination</p>
              <p className="font-medium text-text-charcoal dark:text-text-light">{journeyData.destination}</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Progress Bar */}
      <motion.div 
        className="bg-card-light dark:bg-card-dark p-6 rounded-xl border border-border-light dark:border-border-dark"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <div className="flex justify-between items-center mb-3">
          <span className="text-text-charcoal dark:text-text-light font-medium">Journey Progress</span>
          <span className="text-primary font-semibold">{journeyData.eta} remaining</span>
        </div>
        
        <div className="w-full bg-background-light dark:bg-background-dark rounded-full h-3 mb-4">
          <motion.div 
            className="bg-gradient-to-r from-primary to-success h-3 rounded-full shadow-glow-primary"
            initial={{ width: 0 }}
            animate={{ width: `${journeyData.progress}%` }}
            transition={{ duration: 1, delay: 0.3 }}
          />
        </div>
        
        <div className="flex justify-between text-sm text-text-charcoal/70 dark:text-text-light/70">
          <span>Start</span>
          <span>{journeyData.progress}% Complete</span>
          <span>Destination</span>
        </div>
      </motion.div>

      {/* Journey Stats */}
      <motion.div 
        className="grid grid-cols-2 gap-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <div className="bg-card-light dark:bg-card-dark p-4 rounded-xl border border-border-light dark:border-border-dark text-center">
          <Icon name="speed" className="text-primary mx-auto mb-2" size="lg" />
          <p className="text-2xl font-bold text-text-charcoal dark:text-text-light">{journeyData.speed}</p>
          <p className="text-sm text-text-charcoal/70 dark:text-text-light/70">Current Speed</p>
        </div>
        
        <div className="bg-card-light dark:bg-card-dark p-4 rounded-xl border border-border-light dark:border-border-dark text-center">
          <Icon name="schedule" className="text-success mx-auto mb-2" size="lg" />
          <p className="text-2xl font-bold text-text-charcoal dark:text-text-light">{journeyData.eta}</p>
          <p className="text-sm text-text-charcoal/70 dark:text-text-light/70">ETA</p>
        </div>
      </motion.div>

      {/* Action Buttons */}
      <motion.div
        className="space-y-3"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <Button
          variant="primary"
          size="lg"
          className={`w-full ${isTriggered ? 'bg-success hover:bg-success/90' : 'bg-emergency hover:bg-emergency/90'} text-white font-bold`}
          onClick={handleEmergencyAlert}
          disabled={isTriggered}
        >
          <Icon name="sos" className="mr-3" size="lg" />
          {isTriggered ? 'Emergency Alert Sent' : 'Emergency Alert'}
        </Button>
        
        <Button
          variant="secondary"
          size="md"
          className="w-full border border-border-light dark:border-border-dark"
          onClick={handleEndJourney}
        >
          <Icon name="stop" className="mr-2" />
          End Journey
        </Button>
      </motion.div>

      {/* Emergency Alert Modal */}
      <EmergencyAlert
        isVisible={isVisible}
        onCancel={cancelAlert}
        onComplete={handleEmergencyComplete}
        countdown={10}
      />
    </div>
  )
}