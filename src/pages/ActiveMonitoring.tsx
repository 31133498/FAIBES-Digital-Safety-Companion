import { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { PageLayout } from '@/components/layout/PageLayout'
import { MonitoringHeader } from '@/components/monitoring/MonitoringHeader'
import { ActiveJourneyView } from '@/components/monitoring/ActiveJourneyView'
import { VoiceMonitor } from '@/components/monitoring/VoiceMonitor'
import { DistressSignalSent } from '@/components/emergency/DistressSignalSent'
import { Icon } from '@/components/ui/Icon'

/**
 * Active Journey Monitoring page with real-time safety tracking
 */
export function ActiveMonitoring() {
  const navigate = useNavigate()
  const [voiceKeyword] = useState('help me')
  const [isVoiceActive] = useState(true)
  const [showDistressSignal, setShowDistressSignal] = useState(false)
  
  const handleKeywordDetected = () => {
    console.log('Emergency keyword detected!')
    setShowDistressSignal(true)
  }

  const handleShareStatus = () => {
    console.log('Sharing journey status...')
  }

  const handleEndJourney = () => {
    navigate('/dashboard')
  }

  const handleCancelFalseAlarm = () => {
    setShowDistressSignal(false)
  }

  return (
    <PageLayout showSidebar={false} className="bg-background-light dark:bg-background-dark">
      {/* Navigation Header */}
      <div className="absolute top-4 left-4 z-20">
        <motion.button
          onClick={() => navigate('/dashboard')}
          className="p-3 rounded-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors shadow-sm"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
        >
          <Icon name="arrow_back" className="text-text-charcoal dark:text-text-light" />
        </motion.button>
      </div>

      <div className="flex flex-1 justify-center py-5 md:py-10 px-4">
        <div className="layout-content-container flex flex-col w-full max-w-[960px] flex-1">
          <MonitoringHeader />
          
          <motion.main 
            className="flex-1 px-2 sm:px-6 py-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <ActiveJourneyView
              startTime="3:15 PM"
              destination="Victoria Island"
              eta="4:30 PM"
              vehicle="Toyota Camry, ABC-123"
              onShareStatus={handleShareStatus}
              onEndJourney={handleEndJourney}
            />
          </motion.main>
        </div>
      </div>
      
      <VoiceMonitor 
        isActive={isVoiceActive}
        keyword={voiceKeyword}
        onKeywordDetected={handleKeywordDetected}
      />
      
      {showDistressSignal && (
        <DistressSignalSent onCancelFalseAlarm={handleCancelFalseAlarm} />
      )}
    </PageLayout>
  )
}