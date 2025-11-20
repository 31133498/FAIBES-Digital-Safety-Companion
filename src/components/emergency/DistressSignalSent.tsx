import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { Icon } from '@/components/ui/Icon'
import { EmergencyService, mockEmergencyContacts } from '@/services/emergencyService'

interface DistressSignalSentProps {
  onCancelFalseAlarm: () => void
}

/**
 * Distress signal confirmation screen
 */
export function DistressSignalSent({ onCancelFalseAlarm }: DistressSignalSentProps) {
  useEffect(() => {
    // Send emergency alerts when component mounts
    const emergencyService = EmergencyService.getInstance()
    emergencyService.sendEmergencyAlert({
      userProfile: {
        name: 'Akeem Odebiyi',
        phone: '+2348123456789',
        medicalInfo: 'Type O+ Blood, No known allergies'
      },
      location: {
        latitude: 6.4281,
        longitude: 3.4219,
        address: 'Victoria Island, Lagos, Nigeria'
      },
      timestamp: new Date(),
      emergencyContacts: mockEmergencyContacts
    })
  }, [])

  return (
    <motion.div
      className="fixed inset-0 bg-red-900/90 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      style={{
        background: 'linear-gradient(45deg, #0A192F 0%, #1a0a0d 50%, #0A192F 100%)',
        animation: 'pulse 4s infinite ease-in-out'
      }}
    >
      <motion.div
        className="w-full max-w-md flex flex-col items-center justify-center rounded-xl bg-gray-800 p-8 sm:p-10 text-center shadow-2xl"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <motion.div
          className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-teal-500/10"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <Icon name="cell_tower" className="text-teal-400 text-5xl" />
        </motion.div>

        <h1 className="text-white tracking-tight text-3xl font-bold leading-tight pb-3">
          🚨 Emergency Alert Sent
        </h1>
        
        <div className="text-gray-300 text-base font-normal leading-normal max-w-sm pb-8 space-y-2">
          <p className="font-semibold text-red-300">URGENT: Emergency detected for [User Name]</p>
          <p>📍 Location: Victoria Island, Lagos</p>
          <p>⏰ Time: {new Date().toLocaleTimeString()}</p>
          <p>📱 Alerts sent via SMS & WhatsApp to:</p>
          <ul className="text-sm text-gray-400 mt-2">
            <li>• Emergency contacts (3)</li>
            <li>• Local authorities</li>
            <li>• FAIBES response team</li>
          </ul>
        </div>

        <div className="flex w-full justify-center">
          <motion.button
            onClick={onCancelFalseAlarm}
            className="flex w-full min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-gray-200 text-gray-800 gap-3 text-base font-bold leading-normal tracking-[0.015em] hover:bg-gray-300 transition-colors"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="relative h-6 w-6">
              <svg className="absolute top-0 left-0 h-full w-full" viewBox="0 0 36 36">
                <path
                  className="text-gray-400"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                />
                <motion.path
                  className="text-teal-500"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="currentColor"
                  strokeDasharray="80, 100"
                  strokeLinecap="round"
                  strokeWidth="3"
                  transform="rotate(-90 18 18)"
                  animate={{ strokeDasharray: ["0, 100", "80, 100"] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </svg>
            </div>
            <span>Cancel False Alarm</span>
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  )
}