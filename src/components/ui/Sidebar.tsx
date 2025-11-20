import { motion } from 'framer-motion'
import { Link, useLocation } from 'react-router-dom'
import { Icon } from './Icon'
import { Logo } from './Logo'
import { cn } from '@/lib/utils'

interface NavItem {
  icon: string
  label: string
  href: string
  active?: boolean
}

const mainNavItems: NavItem[] = [
  { icon: 'dashboard', label: 'Dashboard', href: '/dashboard' },
  { icon: 'explore', label: 'Journeys', href: '/journey-selection' },
  { icon: 'monitor_heart', label: 'Monitoring', href: '/active-monitoring' },
  { icon: 'badge', label: 'Digital Identity', href: '/digital-id' },
  { icon: 'group', label: 'Safety Network', href: '/contacts' },
  { icon: 'smart_toy', label: 'Assistant', href: '/assistant' },
]

const bottomNavItems: NavItem[] = [
  { icon: 'local_shipping', label: 'Driver Mode', href: '/driver-dashboard' },
  { icon: 'settings', label: 'Settings', href: '/settings' },
  { icon: 'help', label: 'Help', href: '/help' },
]

/**
 * Sidebar navigation with smooth animations and active states
 */
export function Sidebar() {
  const location = useLocation()
  
  return (
    <motion.nav 
      className="flex h-screen flex-col justify-between bg-card-light dark:bg-card-dark p-4 border-r border-border-light dark:border-border-dark w-64 fixed"
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex flex-col gap-8">
        {/* Brand */}
        <motion.div 
          className="flex items-center gap-3 px-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 bg-primary/20 flex items-center justify-center">
            <Logo size="sm" />
          </div>
          <div className="flex flex-col">
            <h1 className="text-text-charcoal dark:text-text-light text-base font-bold">Fáìbès</h1>
            <p className="text-text-charcoal/70 dark:text-text-light/70 text-sm font-normal">Safety Companion</p>
          </div>
        </motion.div>

        {/* Main Navigation */}
        <div className="flex flex-col gap-2">
          {mainNavItems.map((item, index) => {
            const isActive = location.pathname === item.href
            return (
              <motion.div key={item.label}>
                <Link
                  to={item.href}
                  className={cn(
                    'flex items-center gap-3 px-3 py-2 rounded-full transition-all duration-200',
                    isActive 
                      ? 'bg-primary/20 text-text-charcoal dark:text-text-light dark:bg-primary/30' 
                      : 'hover:bg-text-charcoal/5 dark:hover:bg-text-light/10 text-text-charcoal dark:text-text-light/80'
                  )}
                >
                  <motion.div
                    className="flex items-center gap-3 w-full"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + index * 0.05 }}
                    whileHover={{ x: 2 }}
                  >
                    <Icon 
                      name={item.icon} 
                      className={cn(
                        'text-text-charcoal dark:text-text-light',
                        isActive && 'fill-current'
                      )}
                      size="sm"
                    />
                    <p className="text-sm font-medium">{item.label}</p>
                  </motion.div>
                </Link>
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="flex flex-col gap-1">
        {bottomNavItems.map((item, index) => {
          const isActive = location.pathname === item.href
          return (
            <motion.div key={item.label}>
              <Link
                to={item.href}
                className={cn(
                  'flex items-center gap-3 px-3 py-2 rounded-full transition-all duration-200',
                  isActive
                    ? 'bg-primary/20 text-text-charcoal dark:text-text-light dark:bg-primary/30'
                    : 'hover:bg-text-charcoal/5 dark:hover:bg-text-light/10 text-text-charcoal dark:text-text-light/80'
                )}
              >
                <motion.div
                  className="flex items-center gap-3 w-full"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + index * 0.05 }}
                  whileHover={{ x: 2 }}
                >
                  <Icon name={item.icon} size="sm" />
                  <p className="text-sm font-medium">{item.label}</p>
                </motion.div>
              </Link>
            </motion.div>
          )
        })}
      </div>
    </motion.nav>
  )
}