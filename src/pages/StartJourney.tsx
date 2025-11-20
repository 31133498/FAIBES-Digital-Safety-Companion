import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { PageLayout } from '@/components/layout/PageLayout'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'
import { MapView } from '@/components/map/MapView'
import { PlaceSearch } from '@/components/map/PlaceSearch'
import { DestinationCard } from '@/components/journey/DestinationCard'
import { SafetySettingCard } from '@/components/journey/SafetySettingCard'
import { JourneyModeSelector } from '@/components/journey/JourneyModeSelector'
import { LiveJourneyTracker } from '@/components/journey/LiveJourneyTracker'

import { useGeolocation } from '@/hooks/useGeolocation'
import { useDirections } from '@/hooks/useDirections'
import type { SafetySettings } from '@/types/journey'
import type { SelectedDestination } from '@/types/mapbox'

/**
 * Start Journey page with destination selection and safety settings
 */
export function StartJourney() {
  const navigate = useNavigate()
  const [selectedDestination, setSelectedDestination] = useState<SelectedDestination | undefined>()
  const [selectedMode, setSelectedMode] = useState<string | null>(null)
  const [distressKeywords, setDistressKeywords] = useState('')
  const [isJourneyActive, setIsJourneyActive] = useState(false)
  const [safetySettings, setSafetySettings] = useState<SafetySettings>({
    voiceDetection: { enabled: true, sensitivity: 75 },
    motionDetection: { enabled: false, sensitivity: 50 }
  })

  const { location: userLocation } = useGeolocation()
  const { calculateTravelTime, isCalculating } = useDirections()

  const handlePlaceSelect = async (destination: SelectedDestination) => {
    setSelectedDestination(destination)
    
    // Use global flyToLocation function
    if ((window as any).flyToLocation) {
      ;(window as any).flyToLocation(destination)
    }
    
    // Calculate real travel time if user location is available
    if (userLocation) {
      const travelTime = await calculateTravelTime(userLocation, destination.coordinates)
      setSelectedDestination(prev => prev ? { ...prev, estimatedTime: travelTime } : undefined)
    }
  }

  // Set up map click handler
  useEffect(() => {
    ;(window as any).onMapLocationSelect = handlePlaceSelect
    return () => {
      delete (window as any).onMapLocationSelect
    }
  }, [handlePlaceSelect])

  // Recalculate travel time when user location becomes available
  useEffect(() => {
    if (userLocation && selectedDestination && !selectedDestination.estimatedTime?.includes('min')) {
      calculateTravelTime(userLocation, selectedDestination.coordinates).then(travelTime => {
        setSelectedDestination(prev => prev ? { ...prev, estimatedTime: travelTime } : undefined)
      })
    }
  }, [userLocation, selectedDestination, calculateTravelTime])

  const handleVoiceToggle = (enabled: boolean) => {
    setSafetySettings(prev => ({
      ...prev,
      voiceDetection: { ...prev.voiceDetection, enabled }
    }))
  }

  const handleVoiceSensitivity = (sensitivity: number) => {
    setSafetySettings(prev => ({
      ...prev,
      voiceDetection: { ...prev.voiceDetection, sensitivity }
    }))
  }

  const handleMotionToggle = (enabled: boolean) => {
    setSafetySettings(prev => ({
      ...prev,
      motionDetection: { ...prev.motionDetection, enabled }
    }))
  }

  const handleMotionSensitivity = (sensitivity: number) => {
    setSafetySettings(prev => ({
      ...prev,
      motionDetection: { ...prev.motionDetection, sensitivity }
    }))
  }

  return (
    <PageLayout showSidebar={false} className="bg-background-light dark:bg-background-dark">
      <div className="layout-container flex h-full grow flex-col">
        <div className="px-4 sm:px-10 md:px-20 lg:px-40 flex flex-1 justify-center py-10">
          <div className="layout-content-container flex flex-col max-w-[960px] flex-1">
            
            {/* Page Header */}
            <motion.div 
              className="flex flex-wrap justify-between items-center gap-3 p-4"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex items-center gap-4">
                <motion.button
                  onClick={() => navigate('/journey-selection')}
                  className="p-2 rounded-full hover:bg-text-charcoal/5 dark:hover:bg-text-light/10 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon name="arrow_back" className="text-text-charcoal dark:text-text-light" />
                </motion.button>
                <h1 className="text-text-charcoal dark:text-text-light text-4xl font-bold leading-tight tracking-[-0.033em]">
                  Start a New Journey
                </h1>
              </div>
            </motion.div>

            {/* Search Bar */}
            <div className="px-4 py-3">
              <PlaceSearch onPlaceSelect={handlePlaceSelect} />
            </div>

            {/* Map View */}
            <div className="flex px-4 py-3">
              <MapView />
            </div>

            {/* Destination Card */}
            <div className="p-4">
              <DestinationCard destination={selectedDestination} />
            </div>

            {/* Journey Mode Selection */}
            {selectedDestination && (
              <div className="p-4">
                <JourneyModeSelector 
                  selectedMode={selectedMode}
                  onModeSelect={setSelectedMode}
                />
              </div>
            )}

            {/* AI Safety Settings */}
            <motion.h2 
              className="text-text-charcoal dark:text-text-light text-2xl font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              AI Safety Settings
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 px-4">
              <SafetySettingCard
                icon="mic"
                title="Voice Detection"
                enabled={safetySettings.voiceDetection.enabled}
                sensitivity={safetySettings.voiceDetection.sensitivity}
                onToggle={handleVoiceToggle}
                onSensitivityChange={handleVoiceSensitivity}
                index={0}
              />
              <SafetySettingCard
                icon="sensors"
                title="Motion Detection"
                enabled={safetySettings.motionDetection.enabled}
                sensitivity={safetySettings.motionDetection.sensitivity}
                onToggle={handleMotionToggle}
                onSensitivityChange={handleMotionSensitivity}
                index={1}
              />
            </div>

            {/* Distress Keywords */}
            <motion.h2 
              className="text-text-charcoal dark:text-text-light text-2xl font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              Distress Keywords
            </motion.h2>

            <motion.div 
              className="px-4 py-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.3 }}
            >
              <div className="flex flex-col gap-2">
                <p className="text-sm text-text-charcoal/70 dark:text-text-light/70 px-1">
                  Add words or phrases to trigger an alert. Separate with a comma.
                </p>
                <textarea
                  value={distressKeywords}
                  onChange={(e) => setDistressKeywords(e.target.value)}
                  className="form-textarea flex w-full min-w-0 flex-1 resize-y overflow-hidden rounded-lg text-text-charcoal dark:text-text-light focus:outline-0 focus:ring-2 focus:ring-primary border-none bg-card-light dark:bg-card-dark h-24 placeholder:text-text-charcoal/50 dark:placeholder:text-text-light/50 px-4 py-3 text-base font-normal leading-normal shadow-sm transition-all duration-200"
                  placeholder="e.g., help me, emergency, call the police"
                />
              </div>
            </motion.div>

            {/* Journey Action */}
            <motion.div 
              className="p-4 mt-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.3 }}
            >
              {!isJourneyActive ? (
                <Button
                  variant="primary"
                  size="lg"
                  className="w-full text-lg font-bold text-text-charcoal dark:text-text-light bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark hover:bg-gray-50 dark:hover:bg-gray-700 shadow-card hover:shadow-lg transition-all"
                  onClick={() => {
                    console.log('Starting journey...')
                    setIsJourneyActive(true)
                    navigate('/active-monitoring')
                  }}
                  disabled={!selectedDestination || !selectedMode}
                >
                  Start Journey
                </Button>
              ) : (
                <LiveJourneyTracker />
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </PageLayout>
  )
}