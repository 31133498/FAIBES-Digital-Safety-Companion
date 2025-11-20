import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Icon } from '@/components/ui/Icon'
import { useMapboxSearch } from '@/hooks/useMapboxSearch'
import { cn } from '@/lib/utils'
import type { MapboxPlace, SelectedDestination } from '@/types/mapbox'

interface PlaceSearchProps {
  onPlaceSelect: (destination: SelectedDestination) => void
  className?: string
}

/**
 * Autocomplete search component for Mapbox Places API
 */
export function PlaceSearch({ onPlaceSelect, className }: PlaceSearchProps) {
  const [query, setQuery] = useState('')
  const [isOpen, setIsOpen] = useState(false)
  const [selectedIndex, setSelectedIndex] = useState(-1)
  const inputRef = useRef<HTMLInputElement>(null)
  const { results, isLoading, searchPlaces, clearResults } = useMapboxSearch()

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      searchPlaces(query)
    }, 300)

    return () => clearTimeout(timeoutId)
  }, [query, searchPlaces])

  useEffect(() => {
    setIsOpen(results.length > 0 && query.length > 0)
    setSelectedIndex(-1)
  }, [results, query])

  const handleInputChange = (value: string) => {
    setQuery(value)
  }

  const handlePlaceSelect = (place: MapboxPlace) => {
    const destination: SelectedDestination = {
      name: place.text,
      address: place.place_name,
      coordinates: place.center // Use exact center coordinates for precision
    }
    
    setQuery(place.text)
    setIsOpen(false)
    clearResults()
    onPlaceSelect(destination)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!isOpen) return

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault()
        setSelectedIndex(prev => Math.min(prev + 1, results.length - 1))
        break
      case 'ArrowUp':
        e.preventDefault()
        setSelectedIndex(prev => Math.max(prev - 1, -1))
        break
      case 'Enter':
        e.preventDefault()
        if (selectedIndex >= 0 && results[selectedIndex]) {
          handlePlaceSelect(results[selectedIndex])
        }
        break
      case 'Escape':
        setIsOpen(false)
        inputRef.current?.blur()
        break
    }
  }

  return (
    <div className={cn('relative', className)}>
      <motion.div 
        className="flex w-full flex-1 items-stretch rounded-lg h-14 shadow-sm"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="text-text-charcoal dark:text-text-light/70 flex border-none bg-card-light dark:bg-card-dark items-center justify-center pl-4 rounded-l-lg border-r-0">
          <motion.div
            whileHover={{ scale: 1.1 }}
            transition={{ type: 'spring', stiffness: 400, damping: 17 }}
          >
            <Icon name="search" size="md" />
          </motion.div>
        </div>
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => handleInputChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Enter your destination"
          className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-text-charcoal dark:text-text-light focus:outline-0 focus:ring-2 focus:ring-primary border-none bg-card-light dark:bg-card-dark h-full placeholder:text-text-charcoal/50 dark:placeholder:text-text-light/50 px-4 rounded-l-none border-l-0 pl-2 text-base font-normal leading-normal transition-all duration-200"
        />
        {isLoading && (
          <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
            <motion.div
              className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full"
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            />
          </div>
        )}
      </motion.div>

      {/* Search Results Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="absolute top-full left-0 right-0 mt-2 bg-card-light dark:bg-card-dark rounded-lg shadow-lg border border-border-light dark:border-border-dark z-50 max-h-60 overflow-y-auto"
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
          >
            {results.map((place, index) => (
              <motion.button
                key={place.id}
                className={cn(
                  'w-full text-left px-4 py-3 hover:bg-text-charcoal/5 dark:hover:bg-text-light/10 transition-colors duration-150 first:rounded-t-lg last:rounded-b-lg',
                  selectedIndex === index && 'bg-text-charcoal/5 dark:bg-text-light/10'
                )}
                onClick={() => handlePlaceSelect(place)}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ x: 4 }}
              >
                <div className="flex items-center gap-3">
                  <Icon 
                    name={place.properties?.category?.includes('restaurant') || place.place_type?.includes('poi') ? 'place' : 'location_on'} 
                    size="sm" 
                    className="text-primary flex-shrink-0" 
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium text-text-charcoal dark:text-text-light truncate">
                        {place.text}
                      </p>
                      {place.place_type?.includes('poi') && (
                        <span className="text-xs bg-primary/20 text-primary px-1.5 py-0.5 rounded-full">
                          POI
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-text-charcoal/70 dark:text-text-light/70 truncate">
                      {place.place_name}
                    </p>
                  </div>
                </div>
              </motion.button>
            ))}
            
            {results.length === 0 && query.length > 0 && !isLoading && (
              <div className="px-4 py-3 text-sm text-text-charcoal/70 dark:text-text-light/70 text-center">
                No places found in Nigeria
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}