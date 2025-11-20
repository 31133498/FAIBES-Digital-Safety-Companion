import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'
import { Logo } from '@/components/ui/Logo'
import type { NavigationItem } from '@/types'

const navigationItems: NavigationItem[] = [
  { label: 'Features', href: '#features' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

/**
 * Responsive header with mobile menu and smooth animations
 */
export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <motion.header 
      className="flex items-center justify-between whitespace-nowrap px-4 sm:px-6 md:px-10 py-4"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Logo and Brand */}
      <motion.div 
        className="flex items-center gap-3 text-text-light dark:text-text-dark"
        whileHover={{ scale: 1.02 }}
        transition={{ type: 'spring', stiffness: 400, damping: 17 }}
      >
        <Logo />
        <h2 className="text-xl font-bold">Fáìbès</h2>
      </motion.div>

      {/* Desktop Navigation */}
      <div className="hidden md:flex flex-1 items-center justify-end gap-8">
        <nav className="flex items-center gap-8">
          {navigationItems.map((item, index) => (
            <motion.a
              key={item.label}
              className="text-sm font-medium hover:text-primary transition-colors cursor-pointer"
              href={item.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 + 0.2 }}
              whileHover={{ y: -1 }}
            >
              {item.label}
            </motion.a>
          ))}
        </nav>
        
        <motion.div 
          className="flex gap-3"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
        >
          <Button variant="secondary" size="sm">
            Sign In
          </Button>
          <Button variant="primary" size="sm">
            Create Account
          </Button>
        </motion.div>
      </div>

      {/* Mobile Menu Button */}
      <motion.button
        className="md:hidden p-2 -mr-2"
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        whileTap={{ scale: 0.95 }}
      >
        <Icon 
          name={isMobileMenuOpen ? 'close' : 'menu'} 
          className="text-text-light dark:text-text-dark" 
        />
      </motion.button>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="absolute top-full left-0 right-0 bg-card-light dark:bg-card-dark border-t border-border-light dark:border-border-dark md:hidden z-50"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="flex flex-col gap-4 p-6">
              {navigationItems.map((item, index) => (
                <motion.a
                  key={item.label}
                  className="text-sm font-medium hover:text-primary transition-colors cursor-pointer"
                  href={item.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.label}
                </motion.a>
              ))}
              <div className="flex flex-col gap-3 pt-4 border-t border-border-light dark:border-border-dark">
                <Button variant="secondary" size="sm">
                  Sign In
                </Button>
                <Button variant="primary" size="sm">
                  Create Account
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}