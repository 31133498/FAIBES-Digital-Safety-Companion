import { ReactNode } from 'react'
import { motion } from 'framer-motion'

interface SettingsCardProps {
  title: string
  children: ReactNode
  index: number
}

/**
 * Settings card container with header and content sections
 */
export function SettingsCard({ title, children, index }: SettingsCardProps) {
  return (
    <motion.div 
      className="bg-card-light dark:bg-card-dark rounded-lg shadow-sm border border-border-light/50 dark:border-border-dark/50 overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      whileHover={{ scale: 1.01 }}
    >
      {/* Header */}
      <div className="p-6 border-b border-border-light dark:border-border-dark">
        <h3 className="text-lg font-semibold text-text-charcoal dark:text-text-light">
          {title}
        </h3>
      </div>
      
      {/* Content */}
      <div className="flex flex-col divide-y divide-border-light dark:divide-border-dark">
        {children}
      </div>
    </motion.div>
  )
}