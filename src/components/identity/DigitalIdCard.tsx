import { motion } from 'framer-motion'
import { Icon } from '@/components/ui/Icon'

interface VerificationBadgeProps {
  type: string
  delay?: number
}

function VerificationBadge({ type, delay = 0 }: VerificationBadgeProps) {
  return (
    <motion.div 
      className="flex items-center gap-1.5 text-success"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, delay }}
    >
      <Icon name="verified" className="text-lg fill-current" />
      <p className="text-sm font-medium">{type}</p>
    </motion.div>
  )
}

/**
 * Digital ID card with QR code and verification badges
 */
export function DigitalIdCard() {
  return (
    <motion.section 
      className="p-4 shadow-glow bg-card-light dark:bg-card-dark rounded-xl border border-border-light dark:border-border-dark"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      whileHover={{ scale: 1.01 }}
    >
      <div className="flex flex-col items-stretch justify-start rounded-xl lg:flex-row lg:items-start bg-gradient-to-br from-primary/20 to-transparent dark:from-primary/10 dark:to-transparent p-6">
        {/* QR Code */}
        <motion.div 
          className="flex-shrink-0 w-full lg:w-48 flex justify-center lg:justify-start"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <div className="relative">
            <img 
              alt="QR code for Alex Doe's safety information" 
              className="w-40 h-40 object-cover rounded-lg shadow-md" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuD0S14hSWAb0GJTUX9phuhhwaxZ7oQ_kk22MNRpYnQaMqyn88akfg2hyUCQGEHo-90eCxX1O073oAOFiMNxTlzsZQjuExavG1joqSVEuG85J3iI2stbmumo0qikLPRNEIAErPANKUIy_JEq_MHC6TxhLgZe7DkfyWL6qsG9QZqg838oDGCGOtz1BzrOCyb-1HZ_vfcxlFpD9ymZ4Y1RBNrRGyaMLBcID21OvJ4l3l6Q_x3yaGOjVugyAGuaGPZDAYmg7evExGGVYW8"
            />
            <motion.div
              className="absolute inset-0 rounded-lg border-2 border-primary/30"
              animate={{ opacity: [0.3, 0.7, 0.3] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </motion.div>

        {/* ID Information */}
        <div className="flex w-full min-w-72 grow flex-col items-stretch justify-center gap-4 py-4 lg:px-4">
          <motion.p 
            className="text-sm font-normal leading-normal text-text-charcoal/70 dark:text-text-light/70"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            Fáìbès Safety ID
          </motion.p>
          
          <motion.p 
            className="text-2xl font-bold leading-tight tracking-[-0.015em] text-text-charcoal dark:text-text-light"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            Alex Doe
          </motion.p>
          
          <div className="flex flex-col gap-2">
            <motion.p 
              className="text-base font-normal leading-normal text-text-charcoal/80 dark:text-text-light/80"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              Scan for Emergency Info
            </motion.p>
            
            <div className="flex items-center gap-4 flex-wrap">
              <VerificationBadge type="Phone" delay={0.7} />
              <VerificationBadge type="Email" delay={0.8} />
              <VerificationBadge type="Identity" delay={0.9} />
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  )
}