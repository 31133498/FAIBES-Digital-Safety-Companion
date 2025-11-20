export interface JourneyDestination {
  name: string
  address: string
  estimatedTime: string
}

export interface SafetySettings {
  voiceDetection: {
    enabled: boolean
    sensitivity: number
  }
  motionDetection: {
    enabled: boolean
    sensitivity: number
  }
  distressKeywords: string
}