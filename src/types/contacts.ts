export interface Contact {
  id: string
  name: string
  phone: string
  relationship: string
  avatar?: string
  isPriority: boolean
}

export interface ContactFormData {
  name: string
  phone: string
  relationship: string
  isPriority: boolean
}