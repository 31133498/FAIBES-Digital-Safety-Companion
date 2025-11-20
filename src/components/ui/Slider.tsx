import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface SliderProps {
  id: string
  value: number
  onChange: (value: number) => void
  min?: number
  max?: number
  disabled?: boolean
  className?: string
}

/**
 * Custom slider with smooth animations and styling
 */
export function Slider({ 
  id, 
  value, 
  onChange, 
  min = 0, 
  max = 100, 
  disabled = false, 
  className 
}: SliderProps) {
  return (
    <motion.div 
      className={cn('relative w-full', className)}
      initial={{ opacity: disabled ? 0.4 : 1 }}
      animate={{ opacity: disabled ? 0.4 : 1 }}
      transition={{ duration: 0.2 }}
    >
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        disabled={disabled}
        className={cn(
          'w-full h-1 bg-gray-200 dark:bg-gray-700 rounded-full appearance-none cursor-pointer',
          'focus:outline-none focus:ring-2 focus:ring-primary focus:ring-opacity-50',
          disabled && 'cursor-not-allowed'
        )}
        style={{
          background: `linear-gradient(to right, #B0C4DE 0%, #B0C4DE ${value}%, #e5e7eb ${value}%, #e5e7eb 100%)`
        }}
      />
    </motion.div>
  )
}