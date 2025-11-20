import { forwardRef } from 'react'
import { motion } from 'framer-motion'
import { cn } from '../../lib/utils'
import type { ButtonVariant } from '../../types'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, ButtonVariant {
  children: React.ReactNode
  asChild?: boolean
}

/**
 * Reusable Button component with variants and smooth animations
 */
const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', children, asChild = false, ...props }, ref) => {
    const baseClasses = 'inline-flex items-center justify-center rounded-full font-bold leading-normal tracking-wide transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary/50 disabled:opacity-50 disabled:cursor-not-allowed'
    
    const variants = {
      primary: 'bg-primary text-white shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 hover:scale-105',
      secondary: 'bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white hover:bg-gray-300 dark:hover:bg-gray-600',
      ghost: 'text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800'
    }
    
    const sizes = {
      sm: 'h-10 px-5 text-sm',
      md: 'h-12 px-6 text-base',
      lg: 'h-14 px-8 text-base'
    }

    const Component = asChild ? motion.div : motion.button

    return (
      <Component
        ref={ref}
        className={cn(baseClasses, variants[variant], sizes[size], className)}
        whileHover={{ scale: variant === 'primary' ? 1.05 : 1.02 }}
        whileTap={{ scale: 0.98 }}
        transition={{ type: 'spring', stiffness: 400, damping: 17 }}
        {...props}
      >
        <span className="truncate">{children}</span>
      </Component>
    )
  }
)

Button.displayName = 'Button'

export { Button }