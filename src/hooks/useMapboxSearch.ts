import { useState, useCallback, useEffect } from 'react'
import type { MapboxPlace, MapboxGeocodingResponse } from '@/types/mapbox'

const MAPBOX_TOKEN = import.meta.env.VITE_MAPBOX_ACCESS_TOKEN
const NIGERIA_BBOX = '2.7,4.1,14.7,13.9' // Nigeria bounding box

export function useMapboxSearch() {
  const [results, setResults] = useState<MapboxPlace[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [userLocation, setUserLocation] = useState<[number, number] | null>(null)

  // Get user location for proximity
  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUserLocation([position.coords.longitude, position.coords.latitude])
      },
      () => {
        // Fallback to Lagos center if geolocation fails
        setUserLocation([3.3792, 6.5244])
      }
    )
  }, [])

  const searchPlaces = useCallback(async (query: string) => {
    if (!query.trim() || query.length < 2) {
      setResults([])
      return
    }

    setIsLoading(true)
    setError(null)

    try {
      const proximityParam = userLocation ? `&proximity=${userLocation[0]},${userLocation[1]}` : ''
      
      const response = await fetch(
        `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(query)}.json` +
        `?country=NG` +
        `&types=poi,address` +
        `&autocomplete=true` +
        `&limit=7` +
        `${proximityParam}` +
        `&bbox=${NIGERIA_BBOX}` +
        `&access_token=${MAPBOX_TOKEN}`
      )

      if (!response.ok) {
        throw new Error('Failed to search places')
      }

      const data: MapboxGeocodingResponse = await response.json()
      setResults(data.features)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Search failed')
      setResults([])
    } finally {
      setIsLoading(false)
    }
  }, [userLocation])

  const clearResults = useCallback(() => {
    setResults([])
    setError(null)
  }, [])

  return {
    results,
    isLoading,
    error,
    searchPlaces,
    clearResults
  }
}