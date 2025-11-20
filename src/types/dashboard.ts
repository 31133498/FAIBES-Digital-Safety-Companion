export interface Journey {
  id: string
  title: string
  date: string
  type: 'walk' | 'drive' | 'train'
  status: 'in-progress' | 'completed' | 'canceled'
  icon: string
}

export interface User {
  name: string
  avatar: string
  title: string
}

export interface QuickAction {
  icon: string
  label: string
  variant: 'primary' | 'secondary'
  onClick: () => void
}