import { useState, useEffect } from 'react'

interface User {
  name: string
  email: string
  phone: string
}

/**
 * Authentication hook with simulated backend
 */
export function useAuth() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check for stored auth token
    const token = localStorage.getItem('faibes_token')
    const userData = localStorage.getItem('faibes_user')
    
    if (token && userData) {
      setIsAuthenticated(true)
      setUser(JSON.parse(userData))
    }
    
    setIsLoading(false)
  }, [])

  const logout = () => {
    localStorage.removeItem('faibes_token')
    localStorage.removeItem('faibes_user')
    setIsAuthenticated(false)
    setUser(null)
  }

  return {
    isAuthenticated,
    user,
    isLoading,
    logout
  }
}