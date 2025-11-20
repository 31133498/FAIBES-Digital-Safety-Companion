import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface StatusBadgeProps {
  status: 'in-progress' | 'completed' | 'canceled' | string
  variant?: 'success' | 'warning' | 'error' | 'info'
  className?: string
}

const statusConfig = {
  'in-progress': {
    label: 'In Progress',
    dotClass: 'bg-primary animate-pulse',
    textClass: 'text-text-charcoal dark:text-gray-300'
  },
  'completed': {
    label: 'Completed',
    dotClass: 'bg-status-success',
    textClass: 'text-text-charcoal dark:text-gray-300'
  },
  'canceled': {
    label: 'Canceled',
    dotClass: 'bg-status-alert',
    textClass: 'text-text-charcoal dark:text-gray-300'
  }
}

/**
 * Status badge with animated dot indicator
 */
export function StatusBadge({ status, variant = 'info', className }: StatusBadgeProps) {
  const config = statusConfig[status as keyof typeof statusConfig] || {
    label: status,
    dotClass: variant === 'success' ? 'bg-success' : variant === 'warning' ? 'bg-warning' : variant === 'error' ? 'bg-emergency' : 'bg-primary',
    textClass: 'text-text-charcoal dark:text-gray-300'
  }

  return (
    <motion.div 
      className={cn('flex items-center gap-2', className)}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.2 }}
    >
      <div className={cn('size-3 rounded-full', config.dotClass)} />
      <span className={cn('text-sm font-medium', config.textClass)}>
        {config.label}
      </span>
    </motion.div>
  )
}