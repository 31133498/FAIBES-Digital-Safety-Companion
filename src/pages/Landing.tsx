import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { HeroSection } from '../components/HeroSection'
import { FeaturesSection } from '../components/FeaturesSection'
import { Button } from '../components/ui/Button'
import { Logo } from '../components/ui/Logo'

/**
 * Landing page for FAIBES
 */
export function Landing() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark">
      {/* Header */}
      <motion.header 
        className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex items-center gap-3">
          <Logo size="md" />
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Fáìbès
          </h1>
        </div>
        
        <div className="flex items-center gap-4">
          <Button 
            variant="secondary" 
            onClick={() => navigate('/login')}
            className="hidden sm:block"
          >
            Login
          </Button>
          <Button 
            variant="primary" 
            onClick={() => navigate('/register')}
          >
            Get Started
          </Button>
        </div>
      </motion.header>

      {/* Hero Section */}
      <HeroSection />
      
      {/* Features Section */}
      <FeaturesSection />
      
      {/* CTA Section */}
      <motion.section 
        className="py-20 px-6 text-center bg-primary/5"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
          Ready to Travel Safely?
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-md mx-auto">
          Join thousands of Nigerians who trust FAIBES for their journey safety.
        </p>
        <Button 
          variant="primary" 
          size="lg"
          onClick={() => navigate('/register')}
        >
          Start Your Safe Journey
        </Button>
      </motion.section>
    </div>
  )
}