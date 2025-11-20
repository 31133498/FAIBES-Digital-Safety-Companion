import { motion } from 'framer-motion'
import { Icon } from '@/components/ui/Icon'

interface ActiveJourneyViewProps {
  startTime: string
  destination: string
  eta: string
  vehicle?: string
  onShareStatus: () => void
  onEndJourney: () => void
}

/**
 * Active journey view with map and journey details
 */
export function ActiveJourneyView({ 
  startTime, 
  destination, 
  eta, 
  vehicle,
  onShareStatus,
  onEndJourney 
}: ActiveJourneyViewProps) {
  return (
    <div className="flex flex-col gap-4">
      {/* Map View */}
      <motion.div
        className="bg-cover bg-center flex min-h-[400px] flex-1 flex-col justify-between rounded-lg shadow-sm relative"
        style={{
          backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuCPwvNvq0BPfbcfnWAT3TkEGMEs9tGru0hbIRAUCqmbRMbdMZ8gUZeoPhzlOtuESC0aveBU6OpUPl_U5lCjehCshqG3RyqYJWhDCHJ7yiGJ5ojep7rW_FQilTbP3Jm4vqafO5iCOKkdXMMoi-uShZGWgX5gCU5QDB61vfYD-ZIxf9-mSn0dafuqfUcWKDvzWgSjhlQkcJ78Pnder3X69WlULu9phZjPXJrQe_2r0slBg-Ep4CEo06uY66VQyVWAgWHrZ_Cg0BYodc8')`
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {/* Map Controls */}
        <div className="flex justify-end p-4">
          <div className="flex flex-col items-end gap-2">
            <div className="flex flex-col gap-0.5 rounded-full shadow-md">
              <button className="flex size-10 items-center justify-center rounded-t-full bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm text-gray-700 dark:text-gray-300">
                <Icon name="add" />
              </button>
              <button className="flex size-10 items-center justify-center rounded-b-full bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm text-gray-700 dark:text-gray-300">
                <Icon name="remove" />
              </button>
            </div>
            <button className="flex size-10 items-center justify-center rounded-full bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm shadow-md text-gray-700 dark:text-gray-300">
              <Icon name="my_location" />
            </button>
          </div>
        </div>
      </motion.div>

      {/* Journey Details Card */}
      <motion.div
        className="flex flex-col items-stretch justify-start rounded-lg shadow-sm bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <div className="flex w-full grow flex-col items-stretch justify-center gap-4 p-5">
          <div className="flex justify-between items-start gap-4">
            <div className="flex flex-col">
              <p className="text-gray-500 dark:text-gray-400 text-sm font-normal">
                Start Time: {startTime}
              </p>
              <p className="text-gray-900 dark:text-white text-xl font-bold">
                Trip to {destination}
              </p>
            </div>
            
            {/* AI Monitoring Badge */}
            <div className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-full bg-green-100 dark:bg-green-900/30 px-3">
              <Icon name="shield" className="text-green-600 dark:text-green-400 text-sm" />
              <p className="text-green-600 dark:text-green-400 text-xs font-medium">
                AI Monitoring Enabled
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              <span className="font-medium text-gray-900 dark:text-white">Destination:</span> {destination} | 
              <span className="font-medium text-gray-900 dark:text-white"> ETA:</span> {eta}
            </p>
            {vehicle && (
              <p className="text-gray-500 dark:text-gray-400 text-sm">
                <span className="font-medium text-gray-900 dark:text-white">Vehicle:</span> {vehicle}
              </p>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row flex-1 gap-3 pt-4">
            <button 
              onClick={onShareStatus}
              className="flex w-full sm:w-auto flex-1 cursor-pointer items-center justify-center rounded-full h-12 px-5 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-base font-bold hover:bg-blue-200 dark:hover:bg-blue-900/50 transition-colors"
            >
              Share Status
            </button>
            <button 
              onClick={onEndJourney}
              className="flex w-full sm:w-auto flex-1 cursor-pointer items-center justify-center rounded-full h-12 px-5 bg-red-600 text-white text-base font-bold hover:bg-red-700 transition-colors"
            >
              End Journey
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  )
}