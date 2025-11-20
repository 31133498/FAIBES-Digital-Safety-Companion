import { motion } from 'framer-motion'
import type { SelectedDestination } from '@/types/mapbox'

interface DestinationCardProps {
  destination?: SelectedDestination
}

/**
 * Destination card showing selected location and travel time
 */
export function DestinationCard({ destination }: DestinationCardProps) {
  if (!destination) {
    return (
      <motion.div
        className="flex items-center justify-center gap-6 rounded-lg bg-white dark:bg-gray-800 p-8 shadow-sm border-2 border-dashed border-gray-200 dark:border-gray-700"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3, delay: 0.2 }}
      >
        <div className="text-center">
          <p className="text-gray-400 dark:text-gray-500 text-lg font-medium mb-2">
            No destination selected
          </p>
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            Search for a place to get started
          </p>
        </div>
      </motion.div>
    )
  }
  return (
    <motion.div
      className="flex items-stretch justify-between gap-6 rounded-lg bg-white dark:bg-gray-800 p-4 shadow-sm hover:shadow-md transition-shadow duration-200"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, delay: 0.2 }}
      whileHover={{ y: -2 }}
    >
      <div className="flex flex-col gap-1 flex-[2_2_0px]">
        <p className="text-gray-500 dark:text-gray-400 text-sm font-normal leading-normal">
          Selected Destination
        </p>
        <p className="text-charcoal dark:text-gray-200 text-xl font-bold leading-tight">
          {destination.name}
        </p>
        <p className="text-gray-500 dark:text-gray-400 text-sm font-normal leading-normal">
          {destination.address}
        </p>
      </div>
      <motion.div 
        className="text-charcoal dark:text-gray-300 text-right"
        whileHover={{ scale: 1.05 }}
        transition={{ type: 'spring', stiffness: 400, damping: 17 }}
      >
        <span className="font-bold text-lg">
          {destination.estimatedTime || (
            <span className="flex items-center gap-2">
              <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
              Calculating...
            </span>
          )}
        </span>
        <br />
        <span className="text-sm text-gray-500 dark:text-gray-400">Est. Travel Time</span>
      </motion.div>
    </motion.div>
  )
}