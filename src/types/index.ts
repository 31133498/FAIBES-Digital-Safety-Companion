export interface Feature {
  icon: string
  title: string
  description: string
}

export interface NavigationItem {
  label: string
  href: string
}

export interface ButtonVariant {
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
}