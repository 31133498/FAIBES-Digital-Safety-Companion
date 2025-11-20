import { motion } from 'framer-motion'
import { Card } from '@/components/ui/Card'
import { Icon } from '@/components/ui/Icon'
import type { Feature } from '@/types'
import { getStaggerDelay } from '@/lib/utils'

interface FeatureCardProps extends Feature {
  index: number
}

/**
 * Individual feature card with staggered animation
 */
export function FeatureCard({ icon, title, description, index }: FeatureCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.5, 
        delay: getStaggerDelay(index, 0.15),
        ease: 'easeOut'
      }}
    >
      <Card className="text-center items-center h-full">
        <motion.div 
          className="text-primary mb-4"
          whileHover={{ scale: 1.1, rotate: 5 }}
          transition={{ type: 'spring', stiffness: 400, damping: 17 }}
        >
          <Icon name={icon} size="lg" />
        </motion.div>
        
        <div className="flex flex-col gap-2">
          <h3 className="text-lg font-bold leading-tight text-text-light dark:text-text-dark">
            {title}
          </h3>
          <p className="text-sm font-normal leading-relaxed text-text-subtle-light dark:text-text-subtle-dark">
            {description}
          </p>
        </div>
      </Card>
    </motion.div>
  )
}