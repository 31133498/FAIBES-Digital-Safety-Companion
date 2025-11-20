import { useRef, useEffect, useState } from 'react'
import mapboxgl from 'mapbox-gl'
import type { SelectedDestination } from '@/types/mapbox'

const MAPBOX_TOKEN = import.meta.env.VITE_MAPBOX_ACCESS_TOKEN
const INITIAL_CENTER: [number, number] = [7.4951, 9.0765] // Nigeria center
const INITIAL_ZOOM = 6

export function useMapbox() {
  const mapContainer = useRef<HTMLDivElement>(null)
  const map = useRef<mapboxgl.Map | null>(null)
  const marker = useRef<mapboxgl.Marker | null>(null)
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    if (!mapContainer.current || map.current) return

    mapboxgl.accessToken = MAPBOX_TOKEN

    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/satellite-streets-v12',
      center: INITIAL_CENTER,
      zoom: INITIAL_ZOOM
    })

    map.current.on('load', () => {
      setIsLoaded(true)
    })

    return () => {
      if (map.current) {
        map.current.remove()
        map.current = null
      }
    }
  }, [])

  const flyToLocation = (destination: SelectedDestination) => {
    if (!map.current) return

    // Remove existing marker
    if (marker.current) {
      marker.current.remove()
    }

    // Add new marker
    marker.current = new mapboxgl.Marker({
      color: '#B0C4DE'
    })
      .setLngLat(destination.coordinates)
      .addTo(map.current)

    // Fly to location
    map.current.flyTo({
      center: destination.coordinates,
      zoom: 14,
      duration: 2000,
      essential: true
    })
  }

  return {
    mapContainer,
    map: map.current,
    isLoaded,
    flyToLocation
  }
}