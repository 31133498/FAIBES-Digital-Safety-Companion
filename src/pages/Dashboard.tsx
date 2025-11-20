import { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { PageLayout } from '../components/layout/PageLayout'
import { UserCard } from '../components/dashboard/UserCard'
import { QuickActionCard } from '../components/dashboard/QuickActionCard'
import { JourneyItem } from '../components/dashboard/JourneyItem'
import { ActiveJourneyStatus } from '../components/monitoring/ActiveJourneyStatus'
import { FloatingEmergencyButton } from '../components/emergency/FloatingEmergencyButton'
import { Icon } from '../components/ui/Icon'
import type { Journey, User } from '../types/dashboard'

const user: User = {
  name: 'Elara Vance',
  avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCoYgI9ONPh--oxOTC-Jl33NF0PYkNHPQcjalgZmDme2F2QavPdtqcpMe5YasTXbi9hsFI9cm5JQ82SQoNjtpmscj28DMuP8Ii6Ac1LLIEWXK8sEewH25tcJNg0lVoTMksNX51-93iBzm6-OwyvLd6abzgz8hnOQb4acQuJL9uxT05DRsyTsivgEdwTndOQjISfihFPyNdHj17YhlyVWUe4dFZkbl43gT6Wy8T6CfJrO2Eh5HRsYjE0Ic98-GEJtYKhO2-78qur1M0',
  title: 'Digital Identity Preview'
}

const quickActions = [
  { icon: 'navigation', label: 'Start New Journey', variant: 'primary' as const },
  { icon: 'badge', label: 'View Digital Identity', variant: 'secondary' as const },
  { icon: 'share_location', label: 'Share Live Location', variant: 'secondary' as const }
]

const recentJourneys: Journey[] = [
  {
    id: '1',
    title: 'Walk to Downtown Library',
    date: 'October 26, 2023',
    type: 'walk',
    status: 'in-progress',
    icon: 'directions_walk'
  },
  {
    id: '2',
    title: 'Drive to Northside Park',
    date: 'October 24, 2023',
    type: 'drive',
    status: 'completed',
    icon: 'drive_eta'
  },
  {
    id: '3',
    title: 'Train to Central Station',
    date: 'October 21, 2023',
    type: 'train',
    status: 'canceled',
    icon: 'train'
  }
]

/**
 * Main dashboard page with sidebar navigation and content sections
 */
export function Dashboard() {
  const navigate = useNavigate()
  const [hasActiveJourney] = useState(true) // Simulate active journey
  
  // Mock active journey data
  const activeJourney = {
    journeyType: 'individual' as const,
    destination: 'Victoria Island Office',
    startTime: '2:30 PM',
    estimatedArrival: '4:15 PM'
  }
  
  const handleQuickAction = (label: string) => {
    switch (label) {
      case 'Start New Journey':
        navigate('/journey-selection')
        break
      case 'View Digital Identity':
        navigate('/digital-id')
        break
      case 'Share Live Location':
        // Handle share location action
        console.log('Share location clicked')
        break
      default:
        console.log(`${label} clicked`)
    }
  }
  
  return (
    <PageLayout>
      <div className="p-10">
        <div className="flex flex-col max-w-4xl mx-auto gap-8">
          {/* Active Journey Status */}
          {hasActiveJourney && (
            <ActiveJourneyStatus
              journeyType={activeJourney.journeyType}
              destination={activeJourney.destination}
              startTime={activeJourney.startTime}
              estimatedArrival={activeJourney.estimatedArrival}
            />
          )}

          {/* Page Header */}
          <motion.header 
            className="flex flex-wrap justify-between items-center gap-6"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex flex-col gap-1">
              <h1 className="text-text-charcoal dark:text-text-light text-4xl font-bold tracking-tight">
                Welcome back, Elara
              </h1>
              <p className="text-text-charcoal/70 dark:text-text-light/70 text-base font-normal">
                Here's your safety overview.
              </p>
            </div>
            <UserCard {...user} />
          </motion.header>

          {/* Quick Actions */}
          <section>
            <motion.h2 
              className="text-text-charcoal dark:text-text-light text-xl font-bold mb-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              Quick Actions
            </motion.h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {quickActions.map((action, index) => (
                <QuickActionCard
                  key={action.label}
                  {...action}
                  index={index}
                  onClick={() => handleQuickAction(action.label)}
                />
              ))}
            </div>
          </section>

          {/* Recent Journeys */}
          <section>
            <motion.div 
              className="bg-card-light dark:bg-card-dark p-6 rounded-lg shadow-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.4 }}
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-text-charcoal dark:text-text-light text-xl font-bold">
                  Recent Journeys
                </h2>
                <motion.a 
                  className="text-sm font-medium text-primary hover:underline"
                  href="#"
                  whileHover={{ x: 2 }}
                >
                  View All
                </motion.a>
              </div>
              <div className="flex flex-col gap-4">
                {recentJourneys.map((journey, index) => (
                  <JourneyItem key={journey.id} {...journey} index={index} />
                ))}
              </div>
            </motion.div>
          </section>
        </div>
      </div>
      
      {/* Floating Emergency Button */}
      <FloatingEmergencyButton isJourneyActive={hasActiveJourney} />
    </PageLayout>
  )
}