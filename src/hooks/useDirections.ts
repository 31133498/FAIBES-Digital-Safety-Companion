import { useState, useCallback } from 'react'

const MAPBOX_TOKEN = import.meta.env.VITE_MAPBOX_ACCESS_TOKEN

interface DirectionsResponse {
  routes: Array<{
    duration: number
    distance: number
  }>
}

export function useDirections() {
  const [isCalculating, setIsCalculating] = useState(false)

  const calculateTravelTime = useCallback(async (
    origin: [number, number],
    destination: [number, number]
  ): Promise<string> => {
    setIsCalculating(true)
    
    try {
      const response = await fetch(
        `https://api.mapbox.com/directions/v5/mapbox/driving/${origin[0]},${origin[1]};${destination[0]},${destination[1]}?access_token=${MAPBOX_TOKEN}&geometries=geojson`
      )

      if (!response.ok) throw new Error('Failed to calculate route')

      const data: DirectionsResponse = await response.json()
      
      if (data.routes && data.routes.length > 0) {
        const durationInMinutes = Math.round(data.routes[0].duration / 60)
        return `${durationInMinutes} min`
      }
      
      return '-- min'
    } catch (error) {
      console.error('Error calculating travel time:', error)
      return '-- min'
    } finally {
      setIsCalculating(false)
    }
  }, [])

  return { calculateTravelTime, isCalculating }
}