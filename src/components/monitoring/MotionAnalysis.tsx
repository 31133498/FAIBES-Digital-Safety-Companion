import { motion } from 'framer-motion'

interface MotionDataPoint {
  value: number
  time: string
  isActive?: boolean
}

const motionData: MotionDataPoint[] = [
  { value: 20, time: '-30s' },
  { value: 50, time: '-25s' },
  { value: 20, time: '-20s' },
  { value: 30, time: '-15s' },
  { value: 40, time: '-10s' },
  { value: 25, time: '-5s' },
  { value: 15, time: 'Now', isActive: true }
]

/**
 * Real-time motion analysis chart with animated bars
 */
export function MotionAnalysis() {
  return (
    <motion.div 
      className="lg:col-span-2 flex min-w-72 flex-1 flex-col gap-4 p-6 rounded-lg bg-white/5 border border-white/10 backdrop-blur-sm"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      whileHover={{ scale: 1.01 }}
    >
      <div className="flex flex-col">
        <p className="text-text-light text-lg font-medium leading-normal">
          Motion Analysis
        </p>
        <motion.p 
          className="text-white/50 text-base font-normal leading-normal"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          Live
        </motion.p>
      </div>
      
      <div className="grid min-h-[180px] grid-flow-col gap-4 sm:gap-6 grid-rows-[1fr_auto] items-end justify-items-center">
        {motionData.map((point, index) => (
          <motion.div
            key={point.time}
            className={`w-full rounded-t ${
              point.isActive 
                ? 'bg-primary shadow-glow-primary' 
                : 'bg-primary/20'
            }`}
            style={{ height: `${point.value}%` }}
            initial={{ height: 0 }}
            animate={{ height: `${point.value}%` }}
            transition={{ 
              duration: 0.8, 
              delay: 0.6 + index * 0.1,
              ease: 'easeOut'
            }}
            whileHover={{ 
              scale: 1.05,
              backgroundColor: point.isActive ? undefined : 'rgba(168, 208, 230, 0.4)'
            }}
          />
        ))}
        
        {motionData.map((point) => (
          <p 
            key={`label-${point.time}`}
            className={`text-xs font-bold uppercase tracking-widest ${
              point.isActive ? 'text-primary' : 'text-white/50'
            }`}
          >
            {point.time}
          </p>
        ))}
      </div>
    </motion.div>
  )
}