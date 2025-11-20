import { motion } from 'framer-motion'
import { ChatAvatar } from './ChatAvatar'

/**
 * Typing indicator for AI assistant
 * Shows animated dots while assistant is processing
 */
export function TypingIndicator() {
  return (
    <motion.div
      className="flex items-end gap-3"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
    >
      {/* Assistant Avatar */}
      <ChatAvatar 
        type="assistant" 
        imageUrl="https://lh3.googleusercontent.com/aida-public/AB6AXuA4qDYFA5HCQnBjGb2mwA2VqsiKw-SzRpxDW3qOWULXplI_wAfTZQFQHqE23rhqBCe5ttwPxhHfC4KJKq2gRvQkWujFB7wlVvlUH5GZSLPZ9_FspVYxLVBZr88hCCD5y1MlTE8IE8MpI4uSRDFhiTzIpTbgrBNSGUwEEsFi7UyfWITb5SapPEtg66Lfi1GZPKUdxjn5GzLzYqT2Gv4Y6X5V0BEYAWT3cMIcr5jpTciGX7pgUNZb7q-A3QJxVTNBcNY6xaVxz81E8s0" 
      />

      {/* Typing Animation */}
      <div className="flex items-center space-x-1.5 rounded-lg rounded-bl-none px-4 py-3 bg-gray-100 dark:bg-gray-700">
        {[0, 1, 2].map((index) => (
          <motion.div
            key={index}
            className="h-2 w-2 bg-gray-500 dark:bg-gray-400 rounded-full"
            animate={{ 
              opacity: [0.4, 1, 0.4],
              scale: [1, 1.2, 1]
            }}
            transition={{
              duration: 1.2,
              repeat: Infinity,
              delay: index * 0.2,
              ease: 'easeInOut'
            }}
          />
        ))}
      </div>
    </motion.div>
  )
}