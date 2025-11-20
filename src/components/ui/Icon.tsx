import { cn } from '@/lib/utils'

interface IconProps {
  name: string
  className?: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
}

/**
 * Material Symbols icon wrapper with consistent sizing
 */
export function Icon({ name, className, size = 'md' }: IconProps) {
  const sizes = {
    sm: 'text-xl',
    md: 'text-2xl',
    lg: 'text-3xl',
    xl: 'text-5xl'
  }

  return (
    <span 
      className={cn('material-symbols-outlined select-none', sizes[size], className)}
      style={{
        fontVariationSettings: "'FILL' 0, 'wght' 300, 'GRAD' 0, 'opsz' 24"
      }}
    >
      {name}
    </span>
  )
}