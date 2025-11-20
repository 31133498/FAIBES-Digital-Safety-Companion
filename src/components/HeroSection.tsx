import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Button } from './ui/Button'

/**
 * Hero section with staggered animations and compelling copy
 */
export function HeroSection() {
  const navigate = useNavigate()
  
  return (
    <section className="text-center px-4 py-20 sm:py-24 md:py-32">
      <div className="flex flex-col items-center gap-8">
        <div className="flex flex-col gap-4 text-center items-center">
          <motion.h1 
            className="text-4xl font-black leading-tight tracking-tighter md:text-6xl text-text-light dark:text-text-dark max-w-2xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Fáìbès. Your trusted safety companion.
          </motion.h1>
          
          <motion.h2 
            className="text-lg font-normal leading-normal text-text-subtle-light dark:text-text-subtle-dark max-w-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Helping you stay safe while traveling, wherever you go.
          </motion.h2>
        </div>
        
        <motion.div 
          className="flex w-full max-w-xs flex-col sm:flex-row gap-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <Button 
            variant="primary" 
            size="lg" 
            className="flex-1"
            onClick={() => navigate('/register')}
          >
            Create Account
          </Button>
          <Button 
            variant="secondary" 
            size="lg" 
            className="flex-1"
            onClick={() => navigate('/login')}
          >
            Sign In
          </Button>
        </motion.div>
        
        <motion.div 
          className="w-full max-w-4xl mt-12"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 to-primary/40 rounded-xl blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
            <img 
              className="relative aspect-[16/9] md:aspect-[2/1] w-full object-cover rounded-xl shadow-2xl" 
              alt="A soft, abstract illustration representing safety and travel, with calming pastel color gradients and smooth curves."
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDvLN747yqVNkr0X5VBewcjs0XVXtI__pQ9JOmGnlZ1cWVn0-tcXQw-xPFmZNyOkmzZ9bOsn6fHGhDiovWmL-o1q-aK_VPGPFm4DUlY35-llXEDD0GP6bXdlp-Tb9xeLiHhX2EAXxCN45TeO29TBnWpRaH4g7PHDMl6r8VLhv8GA2yWp2FhGn-Uqieh63kVcJH-MG3b2Bj-mn6Fuf-3LcpT5tw2D07wpCr329F3E1ptwUlccgg7DgA9KIFvm6ENt4j4u8Hd5y46ZNw"
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}