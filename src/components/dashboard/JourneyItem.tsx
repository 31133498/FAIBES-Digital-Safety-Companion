import { motion } from 'framer-motion'
import { Icon } from '@/components/ui/Icon'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { cn } from '@/lib/utils'
import type { Journey } from '@/types/dashboard'

interface JourneyItemProps extends Journey {
  index: number
}

const journeyTypeConfig = {
  walk: { bgClass: 'bg-primary/20', iconClass: 'text-primary-700 dark:text-primary-300' },
  drive: { bgClass: 'bg-status-success/20', iconClass: 'text-green-700 dark:text-green-300' },
  train: { bgClass: 'bg-status-alert/20', iconClass: 'text-red-700 dark:text-red-300' }
}

/**
 * Individual journey item with status indicator and animations
 */
export function JourneyItem({ id, title, date, type, status, icon, index }: JourneyItemProps) {
  const config = journeyTypeConfig[type]
  const isActive = status === 'in-progress'

  return (
    <motion.div
      className={cn(
        'flex items-center justify-between p-4 rounded-lg bg-gray-50 dark:bg-gray-800/50 transition-all duration-200',
        isActive && 'ring-2 ring-primary'
      )}
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1, duration: 0.3 }}
      whileHover={{ x: 4 }}
    >
      <div className="flex items-center gap-4">
        <motion.div 
          className={cn('p-3 rounded-full', config.bgClass)}
          whileHover={{ scale: 1.1 }}
          transition={{ type: 'spring', stiffness: 400, damping: 17 }}
        >
          <Icon name={icon} className={config.iconClass} size="sm" />
        </motion.div>
        <div>
          <p className="font-semibold text-text-charcoal dark:text-gray-200">{title}</p>
          <p className="text-sm text-gray-500 dark:text-gray-400">{date}</p>
        </div>
      </div>
      <StatusBadge status={status} />
    </motion.div>
  )
}