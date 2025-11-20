import { motion } from 'framer-motion'
import { Icon } from '@/components/ui/Icon'
import { cn } from '@/lib/utils'

interface QuickActionCardProps {
  icon: string
  label: string
  variant: 'primary' | 'secondary'
  onClick: () => void
  index: number
}

/**
 * Quick action card with hover animations and variants
 */
export function QuickActionCard({ icon, label, variant, onClick, index }: QuickActionCardProps) {
  const isPrimary = variant === 'primary'

  return (
    <motion.button
      className={cn(
        'flex flex-col items-center justify-center gap-3 p-6 rounded-lg transition-all duration-200',
        isPrimary 
          ? 'bg-primary text-text-charcoal shadow-aura hover:shadow-xl hover:bg-opacity-90' 
          : 'bg-white dark:bg-background-dark/50 shadow-card hover:shadow-lg'
      )}
      onClick={onClick}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.3 }}
      whileHover={{ 
        y: -4,
        transition: { duration: 0.2 }
      }}
      whileTap={{ scale: 0.98 }}
    >
      <motion.div
        whileHover={{ scale: 1.1, rotate: 5 }}
        transition={{ type: 'spring', stiffness: 400, damping: 17 }}
      >
        <Icon 
          name={icon} 
          size="lg"
          className={cn(
            isPrimary 
              ? 'text-text-charcoal' 
              : 'text-text-charcoal dark:text-gray-300'
          )}
        />
      </motion.div>
      <span className={cn(
        'text-base font-bold',
        isPrimary 
          ? 'text-text-charcoal' 
          : 'text-text-charcoal dark:text-gray-200'
      )}>
        {label}
      </span>
    </motion.button>
  )
}