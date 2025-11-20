import { motion } from 'framer-motion'
import { FeatureCard } from '@/components/FeatureCard'
import type { Feature } from '@/types'

const features: Feature[] = [
  {
    icon: 'notifications_active',
    title: 'Real-time Alerts',
    description: 'Receive instant, location-based safety updates and notifications about your surroundings.'
  },
  {
    icon: 'shield_with_heart',
    title: 'Safe Journey Planning',
    description: 'Plan your routes with safety in mind, avoiding potential hazards and insecure areas.'
  },
  {
    icon: 'group',
    title: 'Emergency Contacts',
    description: 'Quickly check-in or alert your trusted contacts with a single touch in case of an emergency.'
  }
]

/**
 * Features section with animated header and staggered feature cards
 */
export function FeaturesSection() {
  return (
    <section className="flex flex-col gap-10 px-4 py-16 sm:py-20" id="features">
      <div className="flex flex-col gap-4 max-w-2xl mx-auto text-center">
        <motion.h2 
          className="text-3xl font-bold leading-tight tracking-tight md:text-4xl text-text-light dark:text-text-dark"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          Travel with confidence
        </motion.h2>
        
        <motion.p 
          className="text-base font-normal leading-relaxed text-text-subtle-light dark:text-text-subtle-dark"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Fáìbès provides you with the tools you need to explore the world securely and with peace of mind.
        </motion.p>
      </div>
      
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.4, delay: 0.4 }}
      >
        {features.map((feature, index) => (
          <FeatureCard
            key={feature.title}
            {...feature}
            index={index}
          />
        ))}
      </motion.div>
    </section>
  )
}