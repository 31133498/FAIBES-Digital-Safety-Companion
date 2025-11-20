import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * Utility function to merge Tailwind classes with proper precedence
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Stagger animation delay for list items
 */
export function getStaggerDelay(index: number, baseDelay = 0.1) {
  return index * baseDelay
}