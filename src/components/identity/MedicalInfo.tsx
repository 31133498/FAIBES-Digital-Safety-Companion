import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'

interface MedicalField {
  label: string
  value: string
}

const medicalData: MedicalField[] = [
  { label: 'Blood Type', value: 'O+' },
  { label: 'Conditions', value: 'Asthma, Mild Hypertension' },
  { label: 'Allergies', value: 'Peanuts' },
  { label: 'Medications', value: 'Albuterol Inhaler (As needed)' }
]

/**
 * Medical information panel with editable fields
 */
export function MedicalInfo() {
  return (
    <motion.div 
      className="flex flex-col gap-6 bg-card-light dark:bg-card-dark p-6 rounded-xl border border-border-light dark:border-border-dark"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.5 }}
      whileHover={{ scale: 1.01 }}
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <motion.h2 
          className="text-lg font-bold leading-tight tracking-[-0.015em] text-text-charcoal dark:text-text-light"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          Medical Information
        </motion.h2>
        <Button
          variant="primary"
          size="sm"
          className="bg-primary text-text-charcoal hover:bg-primary/90"
        >
          Edit
        </Button>
      </div>

      {/* Medical Fields */}
      <div className="grid grid-cols-1 gap-x-6">
        {medicalData.map((field, index) => (
          <motion.div 
            key={field.label}
            className="col-span-1 border-t border-t-border-light dark:border-t-border-dark py-4"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.7 + index * 0.1 }}
            whileHover={{ backgroundColor: 'rgba(168, 208, 230, 0.05)' }}
          >
            <p className="text-sm font-normal leading-normal text-text-charcoal/70 dark:text-text-light/70">
              {field.label}
            </p>
            <motion.p 
              className="text-base font-medium leading-normal mt-1 text-text-charcoal dark:text-text-light"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 + index * 0.1 }}
            >
              {field.value}
            </motion.p>
          </motion.div>
        ))}
      </div>

      {/* Emergency Notice */}
      <motion.div
        className="mt-4 p-4 bg-emergency/10 border border-emergency/20 rounded-lg"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.2 }}
      >
        <p className="text-sm text-emergency font-medium">
          ⚠️ This information is accessible to emergency responders via QR scan
        </p>
      </motion.div>
    </motion.div>
  )
}