import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { StartJourney } from '@/pages/StartJourney'
import { JourneySelection } from '@/pages/JourneySelection'
import { JoinJourney } from '@/pages/JoinJourney'
import { Dashboard } from '@/pages/Dashboard'
import { ActiveMonitoring } from '@/pages/ActiveMonitoring'
import { DigitalIdentity } from '@/pages/DigitalIdentity'
import { SafetyNetwork } from '@/pages/SafetyNetwork'
import { Landing } from '@/pages/Landing'
import { Login } from '@/pages/Login'
import { Register } from '@/pages/Register'
import { ProtectedRoute } from '@/components/auth/ProtectedRoute'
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
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="/journey-selection" element={<ProtectedRoute><JourneySelection /></ProtectedRoute>} />
            <Route path="/start-journey" element={<ProtectedRoute><StartJourney /></ProtectedRoute>} />
            <Route path="/join-journey" element={<ProtectedRoute><JoinJourney /></ProtectedRoute>} />
            <Route path="/active-monitoring" element={<ProtectedRoute><ActiveMonitoring /></ProtectedRoute>} />
            <Route path="/journeys" element={<Navigate to="/journey-selection" replace />} />
            <Route path="/digital-id" element={<ProtectedRoute><DigitalIdentity /></ProtectedRoute>} />
            <Route path="/contacts" element={<ProtectedRoute><SafetyNetwork /></ProtectedRoute>} />
            <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
            <Route path="/voice-trigger" element={<ProtectedRoute><VoiceTrigger /></ProtectedRoute>} />
            <Route path="/assistant" element={<ProtectedRoute><Assistant /></ProtectedRoute>} />
            <Route path="/driver-dashboard" element={<ProtectedRoute><DriverDashboard /></ProtectedRoute>} />
            <Route path="/help" element={<Help />} />
          </Routes>
        </AnimatePresence>
      </Router>
    </div>
  )
}

export default App