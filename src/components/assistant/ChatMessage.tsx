import { motion } from 'framer-motion'
import { ChatAvatar } from './ChatAvatar'

interface Message {
  id: string
  type: 'user' | 'assistant'
  content: string
  timestamp: Date
  hasMap?: boolean
  mapLocation?: string
}

interface ChatMessageProps {
  message: Message
}

/**
 * Individual chat message component
 * Handles both user and assistant messages with map integration
 */
export function ChatMessage({ message }: ChatMessageProps) {
  const isAssistant = message.type === 'assistant'

  return (
    <motion.div
      className={`flex items-end gap-3 ${isAssistant ? '' : 'justify-end'}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Assistant Avatar */}
      {isAssistant && (
        <ChatAvatar 
          type="assistant" 
          imageUrl="https://lh3.googleusercontent.com/aida-public/AB6AXuBrCRCI35Kb7Rxomy62SoVp0M_tIRujGj9sqHGxfFgOqynMqr0nmE3rmViPwL1-FeYh33uPOAp5tXLcGa-p8FZdk9Yhfuzx16Mlfs42MZubxYqoG2V6A-4lQMLxGdxVDePzK4-4oW8g9Bfeotu2NI_1-2c1qtAp8lDsBuHHysnNzWQ8lbwTtCXx7nhPPqrgf8VXXZpf4WJN_ztCUWzeXnjQNw7Hq7hZ7UlZ72qF8cS0SSxlfh-rOb1caww0jWSMLIlo9mYRbpcsGI4" 
        />
      )}

      {/* Message Content */}
      <div className={`flex flex-1 flex-col gap-1 ${isAssistant ? 'items-start' : 'items-end'}`}>
        <p className={`text-xs font-medium ${
          isAssistant 
            ? 'text-gray-500 dark:text-gray-400 ml-2 md:ml-4' 
            : 'text-gray-500 dark:text-gray-400 mr-2 md:mr-4'
        }`}>
          {isAssistant ? 'FAIBES Assistant' : 'You'}
        </p>

        <motion.div
          className={`max-w-xs md:max-w-md ${
            isAssistant 
              ? 'rounded-lg rounded-bl-none bg-gray-100 dark:bg-gray-700' 
              : 'rounded-lg rounded-br-none bg-primary text-white'
          }`}
          whileHover={{ scale: 1.02 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        >
          <p className={`text-sm md:text-base font-normal leading-relaxed px-3 md:px-4 py-2 md:py-3 ${
            isAssistant 
              ? 'text-gray-800 dark:text-gray-100' 
              : 'text-white'
          }`}>
            {message.content}
          </p>

          {/* Map Component */}
          {message.hasMap && (
            <motion.div
              className="mx-3 mb-3 rounded-lg overflow-hidden"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              <div 
                className="w-full aspect-video bg-cover bg-center relative group cursor-pointer"
                style={{
                  backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuCPwvNvq0BPfbcfnWAT3TkEGMEs9tGru0hbIRAUCqmbRMbdMZ8gUZeoPhzlOtuESC0aveBU6OpUPl_U5lCjehCshqG3RyqYJWhDCHJ7yiGJ5ojep7rW_FQilTbP3Jm4vqafO5iCOKkdXMMoi-uShZGWgX5gCU5QDB61vfYD-ZIxf9-mSn0dafuqfUcWKDvzWgSjhlQkcJ78Pnder3X69WlULu9phZjPXJrQe_2r0slBg-Ep4CEo06uY66VQyVWAgWHrZ_Cg0BYodc8')`
                }}
              >
                {/* Map Overlay */}
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                
                {/* Location Pin */}
                <motion.div
                  className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <div className="w-6 h-6 bg-emergency rounded-full border-2 border-white shadow-lg" />
                </motion.div>

                {/* Location Label */}
                <div className="absolute bottom-2 left-2 bg-white/90 dark:bg-gray-800/90 px-2 py-1 rounded text-xs font-medium">
                  {message.mapLocation}
                </div>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>

      {/* User Avatar */}
      {!isAssistant && (
        <ChatAvatar 
          type="user" 
          imageUrl="https://lh3.googleusercontent.com/aida-public/AB6AXuBa5_k0CRmcEUbleKeI0GcRivlVjqRkLFgHlY5DrX6aQ-8dvfLYMPBJPvKt4ycetOz75R-uQGwum4XdCaPtpQqZj2yRcPzxwNrriBuxE_y7cdyLFyyHhHH_OJ98pwMQkfXXj4-lKoVIDZ87la6h1A4kOZSfCXHjsDUtou_oxYvMr655ZnQwGjn-y8Q6nFXcvDiNI_q3F38doNgtkY1RKy573ULuJd-rtPDKW0_0Db_7jlaf6xEMAjfC1oeG2Rffyo0wWom8_scickA" 
        />
      )}
    </motion.div>
  )
}