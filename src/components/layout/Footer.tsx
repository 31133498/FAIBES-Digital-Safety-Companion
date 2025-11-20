import { motion } from 'framer-motion'

/**
 * Simple footer with fade-in animation
 */
export function Footer() {
  return (
    <motion.footer 
      className="flex flex-col gap-6 px-5 py-10 text-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.8, duration: 0.5 }}
    >
      <p className="text-sm font-medium leading-normal text-text-subtle-light dark:text-text-subtle-dark">
        Powered by real-time safety intelligence
      </p>
    </motion.footer>
  )
}