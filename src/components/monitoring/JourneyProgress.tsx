import { motion } from 'framer-motion'

interface JourneyProgressProps {
  progress?: number
  timeRemaining?: string
}

/**
 * Real-time journey progress indicator with animated progress bar
 */
export function JourneyProgress({ 
  progress = 75, 
  timeRemaining = "15 MINS" 
}: JourneyProgressProps) {
  return (
    <motion.div 
      className="flex flex-col gap-4 p-4 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      whileHover={{ scale: 1.01 }}
    >
      <div className="flex gap-6 justify-between items-center">
        <p className="text-gray-900 dark:text-white text-lg font-medium leading-normal">
          Journey Progress
        </p>
        <motion.p 
          className="text-blue-600 dark:text-blue-400 text-sm font-medium leading-normal"
          animate={{ opacity: [1, 0.7, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          {timeRemaining} remaining
        </motion.p>
      </div>
      
      <div className="rounded-full bg-gray-200 dark:bg-gray-700 h-3 overflow-hidden">
        <motion.div 
          className="h-3 rounded-full bg-gradient-to-r from-blue-500 to-blue-600"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
        />
      </div>
      
      <div className="flex justify-between">
        <p className="text-gray-500 dark:text-gray-400 text-sm font-normal leading-normal">Start</p>
        <p className="text-gray-500 dark:text-gray-400 text-sm font-normal leading-normal">Destination</p>
      </div>
    </motion.div>
  )
}