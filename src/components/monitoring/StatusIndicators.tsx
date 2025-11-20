import { motion } from 'framer-motion'
import { StatusCard } from './StatusCard'

interface StatusData {
  id: string
  label: string
  status: 'active' | 'inactive' | 'warning'
}

const statusData: StatusData[] = [
  { id: 'voice', label: 'Voice Monitoring', status: 'active' },
  { id: 'motion', label: 'Motion Detection', status: 'active' }
]

/**
 * Status indicators for monitoring systems with pulsing animations
 */
export function StatusIndicators() {
  return (
    <div className="flex flex-col sm:flex-row flex-wrap gap-4 p-4">
      {statusData.map((item, index) => (
        <motion.div
          key={item.id}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
          className="flex-1"
        >
          <StatusCard {...item} />
        </motion.div>
      ))}
    </div>
  )
}