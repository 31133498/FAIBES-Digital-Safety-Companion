import { motion } from 'framer-motion'
import { Icon } from './Icon'
import { cn } from '@/lib/utils'

interface SearchInputProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  className?: string
}

/**
 * Search input with animated icon and focus states
 */
export function SearchInput({ value, onChange, placeholder, className }: SearchInputProps) {
  return (
    <motion.div 
      className={cn('flex w-full flex-1 items-stretch rounded-lg h-14 shadow-sm', className)}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="text-charcoal dark:text-gray-400 flex border-none bg-white dark:bg-gray-800 items-center justify-center pl-4 rounded-l-lg border-r-0">
        <motion.div
          whileHover={{ scale: 1.1 }}
          transition={{ type: 'spring', stiffness: 400, damping: 17 }}
        >
          <Icon name="search" size="md" />
        </motion.div>
      </div>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-charcoal dark:text-gray-200 focus:outline-0 focus:ring-2 focus:ring-primary border-none bg-white dark:bg-gray-800 h-full placeholder:text-gray-400 px-4 rounded-l-none border-l-0 pl-2 text-base font-normal leading-normal transition-all duration-200"
      />
    </motion.div>
  )
}