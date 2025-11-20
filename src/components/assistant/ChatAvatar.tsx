import { motion } from 'framer-motion'

interface ChatAvatarProps {
  type: 'assistant' | 'user'
  imageUrl?: string
}

/**
 * Chat avatar component with fallback designs
 */
export function ChatAvatar({ type, imageUrl }: ChatAvatarProps) {
  if (imageUrl) {
    return (
      <motion.div
        className="w-10 h-10 rounded-full bg-cover bg-center flex-shrink-0"
        style={{ backgroundImage: `url(${imageUrl})` }}
        whileHover={{ scale: 1.05 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      />
    )
  }

  return (
    <motion.div
      className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
        type === 'assistant' 
          ? 'bg-gradient-to-br from-primary to-secondary' 
          : 'bg-gradient-to-br from-gray-400 to-gray-600'
      }`}
      whileHover={{ scale: 1.05 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
    >
      <span className="text-white text-sm font-bold">
        {type === 'assistant' ? 'F' : 'U'}
      </span>
    </motion.div>
  )
}