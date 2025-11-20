import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Icon } from '@/components/ui/Icon'
import { ChatMessage } from './ChatMessage'
import { TypingIndicator } from './TypingIndicator'


interface Message {
  id: string
  type: 'user' | 'assistant'
  content: string
  timestamp: Date
  hasMap?: boolean
  mapLocation?: string
}

/**
 * FAIBES AI Assistant chat interface
 * Provides intelligent safety assistance and location tracking
 */
export function ChatInterface() {
  const navigate = useNavigate()
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'assistant',
      content: 'Hello, how can I help you keep your family safe today?',
      timestamp: new Date()
    }
  ])
  const [inputValue, setInputValue] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [isRecording, setIsRecording] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages, isTyping])

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputValue,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInputValue('')
    setIsTyping(true)

    // Simulate AI response
    setTimeout(() => {
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'assistant',
        content: getAIResponse(inputValue),
        timestamp: new Date(),
        hasMap: inputValue.toLowerCase().includes('where') || inputValue.toLowerCase().includes('location'),
        mapLocation: 'Lagos, Nigeria'
      }
      
      setMessages(prev => [...prev, assistantMessage])
      setIsTyping(false)
    }, 2000)
  }

  const getAIResponse = (input: string): string => {
    const lowerInput = input.toLowerCase()
    
    if (lowerInput.includes('where') || lowerInput.includes('location')) {
      return 'Tunde is on his way home and is currently on the Third Mainland Bridge.'
    }
    
    if (lowerInput.includes('emergency') || lowerInput.includes('help')) {
      return 'I can help you with emergency situations. Would you like me to alert your emergency contacts or guide you through safety protocols?'
    }
    
    if (lowerInput.includes('journey') || lowerInput.includes('trip')) {
      return 'I can help you start a safe journey. Would you like to set up journey monitoring or invite others to track your trip?'
    }
    
    return 'I\'m here to help with your safety needs. You can ask me about locations, emergency procedures, or journey planning.'
  }

  const handleVoiceInput = () => {
    setIsRecording(!isRecording)
    // Voice recording logic would go here
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  return (
    <div className="flex h-screen w-full max-w-4xl mx-auto flex-col bg-white dark:bg-background-dark shadow-lg">
      {/* Header */}
      <header className="flex items-center justify-between px-4 md:px-6 py-4 bg-primary text-white border-b border-gray-200 dark:border-gray-700 flex-shrink-0">
        <div className="flex items-center gap-3 md:gap-4">
          <motion.button
            onClick={() => navigate('/dashboard')}
            className="p-2 hover:bg-white/10 rounded-full transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Icon name="arrow_back" className="text-white" size="sm" />
          </motion.button>
          <motion.div 
            className="w-5 h-5 md:w-6 md:h-6"
            whileHover={{ rotate: 180 }}
            transition={{ duration: 0.3 }}
          >
            <svg fill="currentColor" viewBox="0 0 48 48" className="w-full h-full">
              <path d="M24 4C25.7818 14.2173 33.7827 22.2182 44 24C33.7827 25.7818 25.7818 33.7827 24 44C22.2182 33.7827 14.2173 25.7818 4 24C14.2173 22.2182 22.2182 14.2173 24 4Z" />
            </svg>
          </motion.div>
          <h2 className="text-lg md:text-xl font-bold tracking-tight">FAIBES Assistant</h2>
        </div>
        
        <div className="flex items-center gap-2">
          <motion.div
            className="h-3 w-3 rounded-full bg-green-400"
            animate={{ opacity: [1, 0.5, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <span className="text-sm font-medium text-gray-200 hidden sm:inline">Online</span>
        </div>
      </header>

      {/* Messages */}
      <main className="flex-1 overflow-y-auto p-3 md:p-6 space-y-4 md:space-y-6 bg-background-light dark:bg-background-dark">
        <AnimatePresence>
          {messages.map((message) => (
            <ChatMessage key={message.id} message={message} />
          ))}
        </AnimatePresence>
        
        {isTyping && <TypingIndicator />}
        <div ref={messagesEndRef} />
      </main>

      {/* Input */}
      <footer className="border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 p-3 md:p-4 flex-shrink-0">
        <div className="flex items-center gap-2 md:gap-3">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask FAIBES a question..."
            className="flex-1 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-transparent focus:border-secondary focus:ring-secondary rounded-full px-4 md:px-5 py-2 md:py-3 text-sm md:text-base transition-all"
          />

          <motion.button
            onClick={handleVoiceInput}
            className={`flex h-10 w-10 md:h-12 md:w-12 items-center justify-center rounded-full transition-colors ${
              isRecording 
                ? 'bg-emergency text-white' 
                : 'text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Icon name="mic" className="text-xl md:text-2xl" />
          </motion.button>

          <motion.button
            onClick={handleSendMessage}
            disabled={!inputValue.trim()}
            className="flex h-10 w-10 md:h-12 md:w-12 items-center justify-center rounded-full bg-secondary text-white hover:bg-opacity-90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            whileHover={{ scale: inputValue.trim() ? 1.05 : 1 }}
            whileTap={{ scale: inputValue.trim() ? 0.95 : 1 }}
          >
            <Icon name="send" className="text-xl md:text-2xl" />
          </motion.button>
        </div>
      </footer>
    </div>
  )
}