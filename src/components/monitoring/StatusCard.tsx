import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface StatusCardProps {
  label: string
  status: 'active' | 'inactive' | 'warning'
}

const statusConfig = {
  active: {
    color: 'bg-success',
    text: 'text-success',
    label: 'Active'
  },
  inactive: {
    color: 'bg-gray-500',
    text: 'text-gray-400',
    label: 'Inactive'
  },
  warning: {
    color: 'bg-emergency',
    text: 'text-emergency',
    label: 'Warning'
  }
}

/**
 * Individual status card with pulsing indicator
 */
export function StatusCard({ label, status }: StatusCardProps) {
  const config = statusConfig[status]
  
  return (
    <motion.div 
      className="flex min-w-[158px] flex-1 items-center gap-4 rounded-lg p-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm"
      whileHover={{ scale: 1.02, borderColor: 'rgba(255,255,255,0.2)' }}
      transition={{ type: 'spring', stiffness: 400, damping: 17 }}
    >
      <div className="relative flex h-3 w-3">
        <motion.span 
          className={cn("absolute inline-flex h-full w-full rounded-full opacity-75", config.color)}
          animate={{ scale: [1, 1.2, 1], opacity: [0.75, 0.3, 0.75] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        />
        <span className={cn("relative inline-flex rounded-full h-3 w-3", config.color)} />
      </div>
      
      <div className="flex flex-col">
        <p className="text-gray-600 dark:text-gray-300 text-base font-medium leading-normal">
          {label}
        </p>
        <motion.p 
          className={cn("tracking-light text-xl font-bold leading-tight", config.text)}
          animate={{ opacity: [1, 0.8, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          {config.label}
        </motion.p>
      </div>
    </motion.div>
  )
}