import { useRef, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import mapboxgl from 'mapbox-gl'
import { cn } from '@/lib/utils'
import type { SelectedDestination } from '@/types/mapbox'

const MAPBOX_TOKEN = import.meta.env.VITE_MAPBOX_ACCESS_TOKEN
const INITIAL_CENTER: [number, number] = [7.4951, 9.0765]
const INITIAL_ZOOM = 6

interface MapViewProps {
  className?: string
}

/**
 * Interactive Mapbox map component with smooth animations
 */
export function MapView({ className }: MapViewProps) {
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

  // Add map click and flyTo functionality
  useEffect(() => {
    if (!map.current || !isLoaded) return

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

      // Fly to location with street-level precision
      map.current.flyTo({
        center: destination.coordinates,
        zoom: 16, // Street-level precision
        duration: 1500,
        essential: true,
        curve: 1.42 // Smooth curve for better UX
      })
    }

    // Reverse geocode on map click
    const handleMapClick = async (e: mapboxgl.MapMouseEvent) => {
      const { lng, lat } = e.lngLat
      
      try {
        const response = await fetch(
          `https://api.mapbox.com/geocoding/v5/mapbox.places/${lng},${lat}.json?access_token=${MAPBOX_TOKEN}&country=NG&types=poi,address&limit=1`
        )
        const data = await response.json()
        
        if (data.features && data.features.length > 0) {
          const place = data.features[0]
          const destination: SelectedDestination = {
            name: place.text || place.place_name.split(',')[0],
            address: place.place_name,
            coordinates: [lng, lat]
          }
          
          // Trigger place selection
          if ((window as any).onMapLocationSelect) {
            ;(window as any).onMapLocationSelect(destination)
          }
        }
      } catch (error) {
        console.error('Reverse geocoding failed:', error)
      }
    }

    map.current.on('click', handleMapClick)
    ;(window as any).flyToLocation = flyToLocation

    return () => {
      if (map.current) {
        map.current.off('click', handleMapClick)
      }
    }
  }, [isLoaded])

  return (
    <motion.div
      className={cn('w-full aspect-[16/7] rounded-lg overflow-hidden relative', className)}
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay: 0.1 }}
    >
      <div ref={mapContainer} className="w-full h-full" />
      
      {/* Loading overlay */}
      {!isLoaded && (
        <div className="absolute inset-0 bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
          <motion.div
            className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          />
        </div>
      )}
    </motion.div>
  )
}