import { motion } from 'framer-motion'

interface ToggleProps {
  checked: boolean
  onChange: () => void
  disabled?: boolean
}

/**
 * Animated toggle switch component
 */
export function Toggle({ checked, onChange, disabled = false }: ToggleProps) {
  return (
    <motion.label 
      className={`relative flex h-[31px] w-[51px] cursor-pointer items-center rounded-full border-none p-0.5 transition-colors ${
        checked 
          ? 'bg-primary justify-end' 
          : 'bg-border-light dark:bg-border-dark justify-start'
      } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
      whileTap={{ scale: disabled ? 1 : 0.95 }}
    >
      <motion.div 
        className="h-full w-[27px] rounded-full bg-white shadow-lg"
        layout
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
      />
      <input 
        type="checkbox" 
        checked={checked}
        onChange={onChange}
        disabled={disabled}
        className="invisible absolute" 
      />
    </motion.label>
  )
}