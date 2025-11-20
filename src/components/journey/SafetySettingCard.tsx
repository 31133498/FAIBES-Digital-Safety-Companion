import { motion } from 'framer-motion'
import { Icon } from '@/components/ui/Icon'
import { Toggle } from '@/components/ui/Toggle'
import { Slider } from '@/components/ui/Slider'
import { cn } from '@/lib/utils'

interface SafetySettingCardProps {
  icon: string
  title: string
  enabled: boolean
  sensitivity: number
  onToggle: (enabled: boolean) => void
  onSensitivityChange: (value: number) => void
  index: number
}

/**
 * Safety setting card with toggle and sensitivity slider
 */
export function SafetySettingCard({
  icon,
  title,
  enabled,
  sensitivity,
  onToggle,
  onSensitivityChange,
  index
}: SafetySettingCardProps) {
  return (
    <motion.div
      className="flex flex-col gap-4 rounded-lg bg-white dark:bg-gray-800 p-5 shadow-sm hover:shadow-md transition-shadow duration-200"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.3 }}
      whileHover={{ y: -2 }}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <motion.div
            whileHover={{ scale: 1.1, rotate: 5 }}
            transition={{ type: 'spring', stiffness: 400, damping: 17 }}
          >
            <Icon name={icon} size="lg" className="text-primary" />
          </motion.div>
          <p className="text-charcoal dark:text-gray-200 text-lg font-medium">{title}</p>
        </div>
        <Toggle
          id={`toggle_${icon}`}
          checked={enabled}
          onChange={onToggle}
        />
      </div>
      
      <motion.div 
        className={cn('flex flex-col gap-2 transition-opacity duration-200', !enabled && 'opacity-40')}
        animate={{ opacity: enabled ? 1 : 0.4 }}
      >
        <label className="text-sm text-gray-500 dark:text-gray-400" htmlFor={`${icon}_sensitivity`}>
          Sensitivity
        </label>
        <Slider
          id={`${icon}_sensitivity`}
          value={sensitivity}
          onChange={onSensitivityChange}
          disabled={!enabled}
        />
      </motion.div>
    </motion.div>
  )
}