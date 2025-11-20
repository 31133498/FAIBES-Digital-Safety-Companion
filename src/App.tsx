import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { StartJourney } from '@/pages/StartJourney'
import { JourneySelection } from '@/pages/JourneySelection'
import { JoinJourney } from '@/pages/JoinJourney'
import { Dashboard } from '@/pages/Dashboard'
import { ActiveMonitoring } from '@/pages/ActiveMonitoring'
import { DigitalIdentity } from '@/pages/DigitalIdentity'
import { SafetyNetwork } from '@/pages/SafetyNetwork'
import { Settings } from '@/pages/Settings'
import { VoiceTrigger } from '@/pages/VoiceTrigger'
import { Assistant } from '@/pages/Assistant'
import { DriverDashboard } from '@/pages/DriverDashboard'
import { Help } from '@/pages/Help'
import { useTheme } from '@/hooks/useTheme'

/**
 * Main App component with routing and theme support
 */
function App() {
  useTheme()

  return (
    <div className="font-display bg-background-light dark:bg-background-dark">
      <Router>
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/journey-selection" element={<JourneySelection />} />
            <Route path="/start-journey" element={<StartJourney />} />
            <Route path="/join-journey" element={<JoinJourney />} />
            <Route path="/active-monitoring" element={<ActiveMonitoring />} />
            <Route path="/journeys" element={<Navigate to="/journey-selection" replace />} />
            <Route path="/digital-id" element={<DigitalIdentity />} />
            <Route path="/contacts" element={<SafetyNetwork />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/voice-trigger" element={<VoiceTrigger />} />
            <Route path="/assistant" element={<Assistant />} />
            <Route path="/driver-dashboard" element={<DriverDashboard />} />
            <Route path="/help" element={<Help />} />
          </Routes>
        </AnimatePresence>
      </Router>
    </div>
  )
}

export default App