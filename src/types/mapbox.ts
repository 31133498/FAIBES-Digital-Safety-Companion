export interface MapboxPlace {
  id: string
  place_name: string
  text: string
  center: [number, number]
  geometry: {
    type: 'Point'
    coordinates: [number, number]
  }
  properties: {
    address?: string
  }
  context?: Array<{
    id: string
    text: string
  }>
}

export interface MapboxGeocodingResponse {
  type: 'FeatureCollection'
  query: string[]
  features: MapboxPlace[]
  attribution: string
}

export interface SelectedDestination {
  name: string
  address: string
  coordinates: [number, number]
  estimatedTime?: string
}