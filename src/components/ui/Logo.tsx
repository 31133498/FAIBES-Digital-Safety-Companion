import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface LogoProps {
  className?: string
  size?: 'sm' | 'md' | 'lg'
}

/**
 * Animated FAIBES logo component
 */
export function Logo({ className, size = 'md' }: LogoProps) {
  const sizes = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-8 h-8'
  }

  return (
    <motion.div
      className={cn(sizes[size], className)}
      whileHover={{ rotate: 5 }}
      transition={{ type: 'spring', stiffness: 400, damping: 17 }}
    >
      <svg 
        className="text-primary w-full h-full" 
        fill="none" 
        viewBox="0 0 48 48" 
        xmlns="http://www.w3.org/2000/svg"
      >
        <path 
          clipRule="evenodd" 
          d="M24 4H42V17.3333V30.6667H24V44H6V30.6667V17.3333H24V4Z" 
          fill="currentColor" 
          fillRule="evenodd"
        />
      </svg>
    </motion.div>
  )
}