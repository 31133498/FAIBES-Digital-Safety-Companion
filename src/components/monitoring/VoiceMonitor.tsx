import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Icon } from '@/components/ui/Icon'

interface VoiceMonitorProps {
  isActive: boolean
  keyword: string
  onKeywordDetected: () => void
}

/**
 * Voice monitoring component for active journey
 * Simulates voice detection and keyword recognition
 */
export function VoiceMonitor({ isActive, keyword, onKeywordDetected }: VoiceMonitorProps) {
  const [isListening, setIsListening] = useState(false)
  const [audioLevel, setAudioLevel] = useState(0)

  useEffect(() => {
    if (!isActive) return

    setIsListening(true)
    
    // Simulate audio level fluctuations
    const interval = setInterval(() => {
      setAudioLevel(Math.random() * 100)
    }, 100)

    // Simulate keyword detection after 10 seconds for demo
    const keywordTimeout = setTimeout(() => {
      if (keyword.toLowerCase().includes('help')) {
        onKeywordDetected()
      }
    }, 10000)

    return () => {
      clearInterval(interval)
      clearTimeout(keywordTimeout)
      setIsListening(false)
    }
  }, [isActive, keyword, onKeywordDetected])

  if (!isActive) return null

  return (
    <motion.div
      className="fixed top-4 right-4 bg-white dark:bg-gray-800 rounded-lg p-4 shadow-lg border border-gray-200 dark:border-gray-700 z-40 max-w-sm"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
    >
      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <motion.div
            animate={isListening ? { scale: [1, 1.2, 1] } : {}}
            transition={{ duration: 1, repeat: Infinity }}
          >
            <Icon name="mic" className="text-red-500" />
          </motion.div>
          
          <div className="flex flex-col">
            <p className="text-sm font-medium text-gray-900 dark:text-white">
              🔴 Live Audio Monitoring
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Listening for: "{keyword}"
            </p>
          </div>

          {/* Audio Level Indicator */}
          <div className="flex items-center gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <motion.div
                key={i}
                className="w-1 bg-green-500 rounded-full"
                animate={{
                  height: audioLevel > i * 20 ? `${8 + i * 2}px` : '4px',
                  opacity: audioLevel > i * 20 ? 1 : 0.3
                }}
                transition={{ duration: 0.1 }}
              />
            ))}
          </div>
        </div>
        
        <div className="text-xs text-gray-600 dark:text-gray-400 bg-yellow-50 dark:bg-yellow-900/20 p-2 rounded border-l-2 border-yellow-400">
          ⚠️ Your audio is being monitored for safety keywords during this journey. Say "{keyword}" to trigger an emergency alert.
        </div>
      </div>
    </motion.div>
  )
}