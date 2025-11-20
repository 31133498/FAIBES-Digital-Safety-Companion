import { motion } from 'framer-motion'
import { Icon } from '@/components/ui/Icon'
import { StatusBadge } from '@/components/ui/StatusBadge'

interface ActiveJourneyStatusProps {
  journeyType: 'individual' | 'group'
  destination: string
  startTime: string
  participantCount?: number
  estimatedArrival?: string
}

/**
 * Active journey status indicator showing live monitoring
 */
export function ActiveJourneyStatus({ 
  journeyType, 
  destination, 
  startTime, 
  participantCount,
  estimatedArrival 
}: ActiveJourneyStatusProps) {
  return (
    <motion.div
      className="bg-gradient-to-r from-success/10 to-primary/10 border border-success/20 rounded-xl p-4 mb-6"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Header with Live Indicator */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <motion.div
            className="flex items-center gap-2"
            animate={{ opacity: [1, 0.7, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <div className="w-3 h-3 bg-success rounded-full shadow-lg shadow-success/30" />
            <span className="text-sm font-semibold text-success">LIVE MONITORING</span>
          </motion.div>
          
          <StatusBadge 
            status={journeyType === 'individual' ? 'Solo Journey' : 'Group Journey'} 
            variant="success" 
          />
        </div>

        <motion.button
          className="p-2 hover:bg-white/50 dark:hover:bg-gray-800/50 rounded-lg transition-colors"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Icon name="more_vert" size="sm" className="text-gray-600 dark:text-gray-400" />
        </motion.button>
      </div>

      {/* Journey Details */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Destination */}
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/10 rounded-lg">
            <Icon name="location_on" size="sm" className="text-primary" />
          </div>
          <div>
            <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide">
              Destination
            </p>
            <p className="font-medium text-gray-900 dark:text-white truncate">
              {destination}
            </p>
          </div>
        </div>

        {/* Start Time */}
        <div className="flex items-center gap-3">
          <div className="p-2 bg-secondary/10 rounded-lg">
            <Icon name="schedule" size="sm" className="text-secondary" />
          </div>
          <div>
            <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide">
              Started
            </p>
            <p className="font-medium text-gray-900 dark:text-white">
              {startTime}
            </p>
          </div>
        </div>

        {/* Participants or ETA */}
        <div className="flex items-center gap-3">
          <div className="p-2 bg-success/10 rounded-lg">
            <Icon 
              name={journeyType === 'group' ? 'group' : 'timer'} 
              size="sm" 
              className="text-success" 
            />
          </div>
          <div>
            <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide">
              {journeyType === 'group' ? 'Participants' : 'ETA'}
            </p>
            <p className="font-medium text-gray-900 dark:text-white">
              {journeyType === 'group' 
                ? `${participantCount} people` 
                : estimatedArrival || 'Calculating...'
              }
            </p>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-3 mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
        <motion.button
          className="flex-1 flex items-center justify-center gap-2 py-2 px-4 bg-primary text-white rounded-lg font-medium hover:bg-primary/90 transition-colors"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <Icon name="visibility" size="sm" />
          View Details
        </motion.button>

        <motion.button
          className="flex items-center justify-center gap-2 py-2 px-4 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <Icon name="share_location" size="sm" />
          Share
        </motion.button>

        <motion.button
          className="flex items-center justify-center gap-2 py-2 px-4 bg-emergency/10 text-emergency rounded-lg font-medium hover:bg-emergency/20 transition-colors"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <Icon name="stop" size="sm" />
          End
        </motion.button>
      </div>
    </motion.div>
  )
}