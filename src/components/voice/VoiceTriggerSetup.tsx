import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Icon } from '@/components/ui/Icon'
import { Button } from '@/components/ui/Button'
import { Toggle } from '@/components/ui/Toggle'

/**
 * Voice trigger configuration component
 * Allows users to set up voice-activated emergency alerts
 */
export function VoiceTriggerSetup() {
  const [safeWord, setSafeWord] = useState('')
  const [isVoiceEnabled, setIsVoiceEnabled] = useState(true)

  const [isTestingKeyword, setIsTestingKeyword] = useState(false)

  const handleTestKeyword = async () => {
    if (!safeWord.trim()) return
    
    setIsTestingKeyword(true)
    setIsRecording(true)
    
    // Simulate voice recognition test
    setTimeout(() => {
      setIsRecording(false)
      setIsTestingKeyword(false)
      // Show success/failure feedback
    }, 3000)
  }

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Header */}
      <motion.div 
        className="text-center mb-8"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-4xl sm:text-5xl font-black text-text-charcoal dark:text-text-light mb-3 tracking-tight">
          Voice Trigger
        </h1>
        <p className="text-text-charcoal/70 dark:text-text-light/70 text-base max-w-md mx-auto">
          Choose a unique keyword the app will detect during emergencies.
        </p>
      </motion.div>

      {/* Main Configuration Card */}
      <motion.div
        className="bg-white dark:bg-subtle-gray-dark/50 rounded-xl shadow-sm border border-subtle-gray-light dark:border-subtle-gray-dark p-6 sm:p-8 mb-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        {/* Sound Wave Visualization */}
        <div className="w-full h-32 flex items-center justify-center mb-8">
          <img 
            className="w-full max-w-xs h-auto object-contain" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuD3EyKyS8iQKHjgW_ivxix6hCGQKaF_ChqUe07ZDoli1ZS39OzCQ6Ro3d3U6eRlM-RtAoWYxEes0JnRXFzqs1nfLCU_CxhFY633mkdbe6br0YlRrVcQ-G9eAHhB6s9wSl2Najeq4XFhAT6516dSYwPuKt1XTDnf9b60qjTkrJVI60HLwjGoCTMWTf3BbPAMtE9OYz3XUIIhqTk4pxBddyWPvJ0luGfvNpHUDdkwBbS1l--oZofps-4o_ceePxOTGgLPrPIrlvK-2kM" 
            alt="Sound wave visualization"
          />
        </div>

        {/* Safe Word Input */}
        <div className="flex flex-col sm:flex-row items-end gap-4 w-full">
          <div className="flex flex-col min-w-40 flex-1">
            <label className="text-deep-blue dark:text-white text-base font-medium mb-2">
              Enter your safe word
            </label>
            <input
              type="text"
              value={safeWord}
              onChange={(e) => setSafeWord(e.target.value)}
              placeholder="e.g., Crimson Sky"
              className="w-full h-14 px-4 rounded-lg border border-subtle-gray-light dark:border-gray-600 bg-background-light dark:bg-background-dark text-deep-blue dark:text-white placeholder:text-text-gray dark:placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-soft-teal transition-all"
            />
          </div>

          <Button
            onClick={handleTestKeyword}
            disabled={!safeWord.trim() || isTestingKeyword}
            className="w-full sm:w-auto h-14 px-6 bg-deep-blue hover:bg-deep-blue/90 text-white font-bold"
            size="lg"
          >
            <AnimatePresence mode="wait">
              {isTestingKeyword ? (
                <motion.div
                  key="testing"
                  className="flex items-center gap-2"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  >
                    <Icon name="mic" size="sm" />
                  </motion.div>
                  <span>Testing...</span>
                </motion.div>
              ) : (
                <motion.div
                  key="test"
                  className="flex items-center gap-2"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <Icon name="mic" size="sm" />
                  <span>Test Keyword</span>
                </motion.div>
              )}
            </AnimatePresence>
          </Button>
        </div>
      </motion.div>

      {/* Voice Monitoring Toggle */}
      <motion.div
        className="bg-white dark:bg-subtle-gray-dark/50 rounded-xl shadow-sm border border-subtle-gray-light dark:border-subtle-gray-dark p-5 mb-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <div className="flex items-center justify-between">
          <p className="text-deep-blue dark:text-white font-medium">
            Enable Voice Monitoring
          </p>
          <Toggle
            checked={isVoiceEnabled}
            onChange={() => setIsVoiceEnabled(!isVoiceEnabled)}
          />
        </div>
      </motion.div>

      {/* Safety Information */}
      <motion.div
        className="bg-subtle-gray-light/50 dark:bg-subtle-gray-dark/30 rounded-lg p-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <div className="flex items-start gap-4">
          <Icon name="info" className="text-deep-blue dark:text-soft-teal mt-1 flex-shrink-0" />
          <div>
            <h3 className="font-bold text-deep-blue dark:text-white mb-1">
              Safety Note
            </h3>
            <p className="text-sm text-text-gray dark:text-gray-300">
              For best results, choose a phrase that is uncommon in your daily conversations 
              to prevent accidental triggers. The app needs microphone access to use this feature.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}