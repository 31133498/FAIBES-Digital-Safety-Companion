import { useState } from 'react'
import { motion } from 'framer-motion'
import { Icon } from '@/components/ui/Icon'
import { Button } from '@/components/ui/Button'

/**
 * Journey Code Generator for drivers/transport operators
 */
export function JourneyCodeGenerator() {
  const [journeyCode, setJourneyCode] = useState<string | null>(null)
  const [route, setRoute] = useState('')
  const [vehicle, setVehicle] = useState('')


  const generateCode = () => {
    const code = Math.random().toString(36).substring(2, 8).toUpperCase()
    setJourneyCode(code)
  }

  return (
    <div className="max-w-md mx-auto space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Generate Journey Code
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Create a code for passengers to join your trip
        </p>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Route
          </label>
          <input
            type="text"
            value={route}
            onChange={(e) => setRoute(e.target.value)}
            placeholder="Lagos to Abuja"
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Vehicle Details
          </label>
          <input
            type="text"
            value={vehicle}
            onChange={(e) => setVehicle(e.target.value)}
            placeholder="Toyota Hiace - ABC-123"
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
          />
        </div>

        <Button
          onClick={generateCode}
          disabled={!route || !vehicle}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white"
        >
          Generate Journey Code
        </Button>
      </div>

      {journeyCode && (
        <motion.div
          className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-6 text-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <Icon name="qr_code" className="text-green-600 dark:text-green-400 text-4xl mb-3 mx-auto" />
          <h3 className="text-lg font-bold text-green-800 dark:text-green-200 mb-2">
            Journey Code Generated
          </h3>
          <div className="text-3xl font-mono font-bold text-green-900 dark:text-green-100 mb-3">
            {journeyCode}
          </div>
          <p className="text-sm text-green-700 dark:text-green-300">
            Share this code with passengers to join your trip
          </p>
          
          <div className="mt-4 text-left">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
              <strong>Route:</strong> {route}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              <strong>Vehicle:</strong> {vehicle}
            </p>
          </div>
        </motion.div>
      )}
    </div>
  )
}