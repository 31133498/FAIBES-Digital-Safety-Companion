import { motion } from 'framer-motion'
import type { User } from '@/types/dashboard'

interface UserCardProps extends User {}

/**
 * User profile card with avatar and identity preview
 */
export function UserCard({ name, avatar, title }: UserCardProps) {
  return (
    <motion.div 
      className="flex items-center gap-4 rounded-lg bg-white dark:bg-background-dark/50 p-3 shadow-card"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.2, duration: 0.3 }}
      whileHover={{ scale: 1.02 }}
    >
      <motion.div 
        className="flex-shrink-0 bg-center bg-no-repeat aspect-square bg-cover rounded-full size-12"
        style={{ backgroundImage: `url(${avatar})` }}
        whileHover={{ scale: 1.05 }}
        transition={{ type: 'spring', stiffness: 400, damping: 17 }}
      />
      <div className="flex flex-col">
        <p className="text-text-charcoal dark:text-gray-200 text-base font-medium">{name}</p>
        <p className="text-gray-500 dark:text-gray-400 text-sm font-normal">{title}</p>
      </div>
    </motion.div>
  )
}