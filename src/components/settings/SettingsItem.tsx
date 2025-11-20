import { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { Icon } from '@/components/ui/Icon'

interface SettingsItemProps {
  icon: string
  title: string
  description: string
  onClick?: () => void
  rightElement?: ReactNode
  hasChevron?: boolean
}

/**
 * Individual settings item with icon, text, and optional action
 */
export function SettingsItem({ 
  icon, 
  title, 
  description, 
  onClick, 
  rightElement, 
  hasChevron 
}: SettingsItemProps) {
  const isClickable = onClick || hasChevron

  return (
    <motion.div 
      className={`flex items-center gap-4 px-6 min-h-[72px] py-3 justify-between ${
        isClickable ? 'cursor-pointer hover:bg-text-charcoal/5 dark:hover:bg-text-light/5' : ''
      } transition-colors`}
      onClick={onClick}
      whileHover={isClickable ? { x: 2 } : {}}
      whileTap={isClickable ? { scale: 0.98 } : {}}
    >
      <div className="flex items-center gap-4">
        {/* Icon */}
        <div className="text-text-charcoal/70 dark:text-text-light/70 flex items-center justify-center rounded-lg bg-background-light dark:bg-background-dark shrink-0 size-12">
          <Icon name={icon} />
        </div>
        
        {/* Text Content */}
        <div className="flex flex-col justify-center">
          <p className="text-text-charcoal dark:text-text-light text-base font-medium line-clamp-1">
            {title}
          </p>
          <p className="text-text-charcoal/70 dark:text-text-light/70 text-sm font-normal line-clamp-2">
            {description}
          </p>
        </div>
      </div>
      
      {/* Right Element */}
      <div className="shrink-0">
        {rightElement || (hasChevron && (
          <div className="text-text-charcoal/70 dark:text-text-light/70 flex size-7 items-center justify-center">
            <Icon name="chevron_right" />
          </div>
        ))}
      </div>
    </motion.div>
  )
}