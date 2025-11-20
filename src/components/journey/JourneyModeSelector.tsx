import { motion } from 'framer-motion'
import { Icon } from '@/components/ui/Icon'

interface JourneyMode {
  id: string
  name: string
  icon: string
  description: string
}

interface JourneyModeSelectorProps {
  selectedMode: string | null
  onModeSelect: (mode: string) => void
}

const journeyModes: JourneyMode[] = [
  { id: 'walking', name: 'Walking', icon: 'directions_walk', description: 'On foot journey' },
  { id: 'driving', name: 'Driving', icon: 'drive_eta', description: 'Car journey' },
  { id: 'transit', name: 'Public Transit', icon: 'train', description: 'Bus, train, or metro' },
  { id: 'cycling', name: 'Cycling', icon: 'directions_bike', description: 'Bicycle journey' }
]

/**
 * Journey mode selector for individual journeys
 */
export function JourneyModeSelector({ selectedMode, onModeSelect }: JourneyModeSelectorProps) {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
        Select Journey Mode
      </h3>
      
      <div className="grid grid-cols-2 gap-3">
        {journeyModes.map((mode, index) => (
          <motion.button
            key={mode.id}
            onClick={() => onModeSelect(mode.id)}
            className={`p-4 rounded-lg border-2 transition-all ${
              selectedMode === mode.id
                ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
            }`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="flex flex-col items-center gap-2">
              <Icon 
                name={mode.icon} 
                className={`text-2xl ${
                  selectedMode === mode.id 
                    ? 'text-blue-600 dark:text-blue-400' 
                    : 'text-gray-600 dark:text-gray-400'
                }`} 
              />
              <span className={`font-medium ${
                selectedMode === mode.id 
                  ? 'text-blue-900 dark:text-blue-100' 
                  : 'text-gray-900 dark:text-white'
              }`}>
                {mode.name}
              </span>
              <span className="text-xs text-gray-500 dark:text-gray-400 text-center">
                {mode.description}
              </span>
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  )
}