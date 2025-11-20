import { useState, useCallback } from 'react'

interface EmergencyAlertState {
  isVisible: boolean
  isTriggered: boolean
  countdown: number
}

/**
 * Hook for managing emergency alert state and actions
 */
export function useEmergencyAlert(initialCountdown = 10) {
  const [state, setState] = useState<EmergencyAlertState>({
    isVisible: false,
    isTriggered: false,
    countdown: initialCountdown
  })

  const triggerAlert = useCallback(() => {
    setState(prev => ({
      ...prev,
      isVisible: true,
      isTriggered: false,
      countdown: initialCountdown
    }))
  }, [initialCountdown])

  const cancelAlert = useCallback(() => {
    setState(prev => ({
      ...prev,
      isVisible: false,
      isTriggered: false
    }))
  }, [])

  const completeAlert = useCallback(() => {
    setState(prev => ({
      ...prev,
      isVisible: false,
      isTriggered: true
    }))
  }, [])

  const resetAlert = useCallback(() => {
    setState(prev => ({
      ...prev,
      isVisible: false,
      isTriggered: false
    }))
  }, [])

  return {
    ...state,
    triggerAlert,
    cancelAlert,
    completeAlert,
    resetAlert
  }
}