import { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { Sidebar } from '@/components/ui/Sidebar'

interface PageLayoutProps {
  children: ReactNode
  showSidebar?: boolean
  className?: string
}

/**
 * Consistent page layout with sidebar and smooth transitions
 */
export function PageLayout({ children, showSidebar = true, className = '' }: PageLayoutProps) {
  return (
    <motion.div 
      className={`relative flex min-h-screen w-full flex-col overflow-x-hidden ${className}`}
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
    >
      <div className="flex h-full grow flex-row">
        {showSidebar && <Sidebar />}
        <main className={showSidebar ? 'flex-1 ml-64' : 'flex-1'}>
          {children}
        </main>
      </div>
    </motion.div>
  )
}