import { motion } from 'framer-motion'

interface StatItemProps {
  label: string
  value: string
  delay?: number
}

function StatItem({ label, value, delay = 0 }: StatItemProps) {
  return (
    <motion.div 
      className="flex flex-col gap-1"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
    >
      <p className="text-white/70 text-base font-medium leading-normal">
        {label}
      </p>
      <motion.p 
        className="text-text-light tracking-tight font-bold leading-tight"
        style={{ fontSize: label === 'Current Location' ? '1.5rem' : '2.25rem' }}
        whileHover={{ scale: 1.05 }}
        transition={{ type: 'spring', stiffness: 400, damping: 17 }}
      >
        {value}
      </motion.p>
    </motion.div>
  )
}

/**
 * Journey statistics display with animated counters
 */
export function JourneyStats() {
  return (
    <motion.div 
      className="flex flex-col gap-4 rounded-lg p-6 bg-white/5 border border-white/10 backdrop-blur-sm"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.5 }}
      whileHover={{ scale: 1.01 }}
    >
      <div className="flex flex-col gap-6">
        <StatItem 
          label="Current Speed" 
          value="55 MPH" 
          delay={0.6}
        />
        <StatItem 
          label="ETA" 
          value="15 MINS" 
          delay={0.7}
        />
        <StatItem 
          label="Current Location" 
          value="Maple Ave & 4th St" 
          delay={0.8}
        />
      </div>
    </motion.div>
  )
}