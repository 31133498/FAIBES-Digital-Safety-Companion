import { motion } from 'framer-motion'
import { Icon } from '@/components/ui/Icon'
import { EmergencyAlert } from '@/components/emergency/EmergencyAlert'
import { useEmergencyAlert } from '@/hooks/useEmergencyAlert'

/**
 * Floating action buttons for emergency and sharing
 */
export function FloatingActions() {
  const { isVisible, isTriggered, triggerAlert, cancelAlert, completeAlert } = useEmergencyAlert()

  const handleEmergencyComplete = () => {
    completeAlert()
    console.log('Emergency alert sent from monitoring page!')
  }

  return (
    <>
      <div className="fixed bottom-8 right-8 flex flex-col items-end gap-4 z-50">
      {/* Share Journey Button */}
      <motion.button 
        className="flex items-center justify-center gap-3 rounded-full h-14 px-6 bg-blue-600 text-white font-bold text-lg hover:bg-blue-700 transition-all shadow-lg backdrop-blur-sm"
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.8 }}
        whileHover={{ 
          scale: 1.05,
          boxShadow: '0 10px 30px rgba(168, 208, 230, 0.3)'
        }}
        whileTap={{ scale: 0.95 }}
      >
        <Icon name="share_location" />
        <span>Share Journey</span>
      </motion.button>
      
        {/* Emergency Button */}
        <motion.button 
          className={`group flex items-center justify-center rounded-full h-24 w-24 text-white transition-all ${
            isTriggered ? 'bg-success' : 'bg-emergency'
          }`}
          style={{
            boxShadow: isTriggered 
              ? '0 0 20px 5px rgba(127, 209, 185, 0.4)'
              : '0 0 20px 5px rgba(247, 108, 108, 0.4)'
          }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ 
            opacity: 1, 
            scale: 1,
            boxShadow: isTriggered ? [
              '0 0 20px 5px rgba(127, 209, 185, 0.4)',
              '0 0 25px 10px rgba(127, 209, 185, 0.5)',
              '0 0 20px 5px rgba(127, 209, 185, 0.4)'
            ] : [
              '0 0 20px 5px rgba(247, 108, 108, 0.4)',
              '0 0 25px 10px rgba(247, 108, 108, 0.5)',
              '0 0 20px 5px rgba(247, 108, 108, 0.4)'
            ]
          }}
          transition={{ 
            duration: 0.5, 
            delay: 1,
            boxShadow: {
              duration: 1.5,
              repeat: Infinity,
              ease: 'easeInOut'
            }
          }}
          whileHover={{ 
            scale: 1.1,
            boxShadow: isTriggered 
              ? '0 0 25px 8px rgba(127, 209, 185, 0.5)'
              : '0 0 25px 8px rgba(247, 108, 108, 0.5)'
          }}
          whileTap={{ scale: 0.9 }}
          onClick={triggerAlert}
          disabled={isTriggered}
        >
          <Icon 
            name={isTriggered ? 'check' : 'sos'} 
            size="xl" 
            className="!text-5xl font-bold" 
          />
        </motion.button>
      </div>

      {/* Emergency Alert Modal */}
      <EmergencyAlert
        isVisible={isVisible}
        onCancel={cancelAlert}
        onComplete={handleEmergencyComplete}
        countdown={10}
      />
    </>
  )
}