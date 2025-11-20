import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Icon } from './Icon'

interface NavigationHeaderProps {
  onBack?: () => void
  backTo?: string
  title?: string
  className?: string
}

/**
 * Reusable navigation header with back button
 */
export function NavigationHeader({ onBack, backTo, title, className = '' }: NavigationHeaderProps) {
  const navigate = useNavigate()

  const handleBack = () => {
    if (onBack) {
      onBack()
    } else if (backTo) {
      navigate(backTo)
    } else {
      navigate(-1)
    }
  }

  return (
    <motion.div 
      className={`flex items-center gap-4 p-4 ${className}`}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <motion.button
        onClick={handleBack}
        className="p-2 rounded-full hover:bg-text-charcoal/5 dark:hover:bg-text-light/10 transition-colors"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <Icon name="arrow_back" className="text-text-charcoal dark:text-text-light" />
      </motion.button>
      
      {title && (
        <h1 className="text-xl font-semibold text-text-charcoal dark:text-text-light">
          {title}
        </h1>
      )}
    </motion.div>
  )
}