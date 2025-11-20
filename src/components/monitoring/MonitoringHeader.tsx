import { motion } from 'framer-motion'
import { Logo } from '@/components/ui/Logo'
import { Icon } from '@/components/ui/Icon'

/**
 * Header for active monitoring with settings access
 */
export function MonitoringHeader() {
  return (
    <motion.header 
      className="flex items-center justify-between whitespace-nowrap border-b border-solid border-gray-200 dark:border-gray-700 px-6 sm:px-10 py-4"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <motion.div 
        className="flex items-center gap-4 text-text-charcoal dark:text-text-light"
        whileHover={{ scale: 1.02 }}
        transition={{ type: 'spring', stiffness: 400, damping: 17 }}
      >
        <div className="size-5 text-primary">
          <Logo size="sm" />
        </div>
        <h2 className="text-text-charcoal dark:text-text-light text-xl font-bold leading-tight tracking-[-0.015em]">
          Fáìbès
        </h2>
      </motion.div>
      
      <motion.button 
        className="flex max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-10 w-10 bg-gray-100 dark:bg-gray-800 text-text-charcoal dark:text-text-light hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
        whileHover={{ scale: 1.1, rotate: 90 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: 'spring', stiffness: 400, damping: 17 }}
      >
        <Icon name="settings" className="text-text-charcoal dark:text-text-light" />
      </motion.button>
    </motion.header>
  )
}