import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { PageLayout } from '@/components/layout/PageLayout'
import { JourneyCodeGenerator } from '@/components/journey/JourneyCodeGenerator'
import { Icon } from '@/components/ui/Icon'

/**
 * Driver Dashboard for transport operators
 */
export function DriverDashboard() {
  const navigate = useNavigate()

  return (
    <PageLayout>
      <div className="p-6 max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          className="flex items-center gap-4 mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <button
            onClick={() => navigate('/dashboard')}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
          >
            <Icon name="arrow_back" className="text-gray-600 dark:text-gray-400" />
          </button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Driver Dashboard
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Manage your trips and passenger safety
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Journey Code Generator */}
          <motion.div
            className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <JourneyCodeGenerator />
          </motion.div>

          {/* Quick Stats */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Today's Trips
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 dark:text-gray-400">Active Journeys</span>
                  <span className="font-semibold text-green-600">2</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 dark:text-gray-400">Total Passengers</span>
                  <span className="font-semibold text-blue-600">28</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 dark:text-gray-400">Safety Alerts</span>
                  <span className="font-semibold text-gray-600">0</span>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <Icon name="info" className="text-blue-600 dark:text-blue-400 mt-1" />
                <div>
                  <h4 className="font-semibold text-blue-900 dark:text-blue-100">
                    Digital Manifest Benefits
                  </h4>
                  <p className="text-sm text-blue-800 dark:text-blue-200 mt-1">
                    No more paper forms. Instant passenger verification. Real-time safety monitoring.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </PageLayout>
  )
}