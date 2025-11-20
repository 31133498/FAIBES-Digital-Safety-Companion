import { motion } from 'framer-motion'

interface MapPreviewProps {
  imageUrl: string
  location: string
  alt: string
}

/**
 * Interactive map preview with hover effects
 */
export function MapPreview({ imageUrl, location, alt }: MapPreviewProps) {
  return (
    <motion.div
      className="w-full bg-center bg-no-repeat aspect-[16/7] bg-cover rounded-lg object-cover overflow-hidden relative group cursor-pointer"
      style={{ backgroundImage: `url(${imageUrl})` }}
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay: 0.1 }}
      whileHover={{ scale: 1.02 }}
    >
      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <div className="absolute bottom-4 left-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <p className="text-sm font-medium">{location}</p>
      </div>
      <div className="sr-only">{alt}</div>
    </motion.div>
  )
}