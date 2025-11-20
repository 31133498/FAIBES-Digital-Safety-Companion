import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { PageLayout } from '@/components/layout/PageLayout'
import { ChatInterface } from '@/components/assistant/ChatInterface'
import { Icon } from '@/components/ui/Icon'

/**
 * FAIBES AI Assistant Page
 * Intelligent safety companion for location tracking and emergency assistance
 */
export function Assistant() {
  const navigate = useNavigate()

  return (
    <PageLayout showSidebar={false}>
      <div className="flex h-screen w-full flex-col items-center bg-background-light dark:bg-background-dark">
        {/* Chat Interface */}
        <motion.div
          className="flex-1 w-full flex justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <ChatInterface />
        </motion.div>
      </div>
    </PageLayout>
  )
}