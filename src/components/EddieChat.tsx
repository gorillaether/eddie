'use client'

// CHANGED: useEffect is now imported from React
import { useState, useEffect } from 'react'
import Image from 'next/image'
import { askEddie, ModelWeights } from '@/lib/firebase' 
import { Send, Loader2 } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

interface Message {
  role: 'user' | 'eddie'
  content: string
  timestamp: Date
}

// Animated PNG Horse Head Component
function AnimatedEddieAvatar({ 
  isThinking = false, 
  isExcited = false, 
  isAnalyzing = false 
}: {
  isThinking?: boolean
  isExcited?: boolean
  isAnalyzing?: boolean
}) {
  const currentState = isExcited ? 'excited' : isAnalyzing ? 'analyzing' : isThinking ? 'thinking' : 'idle';

  // Color schemes for glow effects
  const getColors = () => {
    switch (currentState) {
      case 'thinking': return { 
        main: '#1e40af',
        bg: '#dbeafe',
        glow: '#3b82f6'
      };
      case 'excited': return { 
        main: '#059669',
        bg: '#d1fae5', 
        glow: '#10b981'
      };
      case 'analyzing': return { 
        main: '#7c3aed',
        bg: '#ede9fe',
        glow: '#8b5cf6'
      };
      default: return { 
        main: '#dc2626',
        bg: '#fef2f2',
        glow: '#ef4444'
      };
    }
  };

  const colors = getColors();

  return (
    <div className="relative w-10 h-10">
      {/* Background Glow Ring */}
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{ backgroundColor: colors.bg }}
        animate={{
          scale: currentState === 'excited' ? [1, 1.6, 1.3, 1.6, 1] : 
                 currentState === 'thinking' ? [1, 1.3, 1] : 
                 currentState === 'analyzing' ? [1, 1.4, 1.1, 1.4, 1] : 1,
          opacity: currentState === 'idle' ? 0.4 : [0.4, 0.9, 0.4]
        }}
        transition={{
          duration: currentState === 'excited' ? 1.5 : 
                   currentState === 'thinking' ? 2.5 : 
                   currentState === 'analyzing' ? 3 : 0,
          repeat: currentState !== 'idle' ? Infinity : 0,
          ease: "easeInOut"
        }}
      />

      {/* Outer Glow Effect */}
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{ 
          background: `radial-gradient(circle, ${colors.glow}40 0%, ${colors.glow}20 50%, transparent 70%)`,
          filter: 'blur(2px)'
        }}
        animate={{
          scale: currentState === 'excited' ? [1, 1.8, 1.4] : 
                 currentState === 'thinking' ? [1, 1.5, 1] : 
                 currentState === 'analyzing' ? [1, 1.6, 1.2] : 1,
          opacity: currentState === 'idle' ? 0.3 : [0.3, 0.8, 0.3]
        }}
        transition={{
          duration: currentState === 'excited' ? 1.2 : 
                   currentState === 'thinking' ? 2 : 
                   currentState === 'analyzing' ? 2.8 : 0,
          repeat: currentState !== 'idle' ? Infinity : 0,
          ease: "easeInOut"
        }}
      />

      {/* Main Horse Container */}
      <motion.div
        className="relative w-10 h-10 rounded-full overflow-hidden shadow-lg z-10 flex items-center justify-center bg-white border-2"
        style={{ borderColor: colors.main }}
        animate={{
          scale: currentState === 'excited' ? [1, 1.3, 1.15, 1.25, 1] : 
                 currentState === 'thinking' ? [1, 1.1, 0.98, 1.08, 1] : 
                 currentState === 'analyzing' ? [1, 1.12, 1.05, 1.12, 1] : 1,
          rotate: currentState === 'excited' ? [-8, 8, -5, 5, 0] : 
                  currentState === 'thinking' ? [-3, 3, -2, 2, 0] : 
                  currentState === 'analyzing' ? [-2, 2, -1, 1, 0] : 0,
          y: currentState === 'excited' ? [0, -8, 3, -6, 0] : 
             currentState === 'thinking' ? [0, -3, 1, -2, 0] : 
             currentState === 'analyzing' ? [0, -2, 1, 0] : 0
        }}
        transition={{
          duration: currentState === 'excited' ? 1.2 : 
                   currentState === 'thinking' ? 3 : 
                   currentState === 'analyzing' ? 3.5 : 0,
          repeat: currentState === 'excited' ? 3 : 
                  currentState !== 'idle' ? Infinity : 0,
          ease: "easeInOut"
        }}
      >
        {/* Animated PNG Horse */}
        <motion.div // Using a div for motion on the container
          className="w-8 h-8"
          animate={{
            filter: currentState === 'excited' ? [
              'brightness(1) saturate(1)',
              'brightness(1.3) saturate(1.4)',
              'brightness(1.1) saturate(1.2)',
              'brightness(1.3) saturate(1.4)',
              'brightness(1) saturate(1)'
            ] : currentState === 'thinking' ? [
              'brightness(1) hue-rotate(0deg)',
              'brightness(1.2) hue-rotate(10deg)',
              'brightness(1) hue-rotate(0deg)'
            ] : currentState === 'analyzing' ? [
              'brightness(1) contrast(1)',
              'brightness(1.15) contrast(1.2)',
              'brightness(1) contrast(1)'
            ] : 'brightness(1) saturate(1)'
          }}
          transition={{
            duration: currentState === 'excited' ? 1.2 : 
                     currentState === 'thinking' ? 2.5 : 
                     currentState === 'analyzing' ? 3 : 0,
            repeat: currentState === 'excited' ? 3 : 
                    currentState !== 'idle' ? Infinity : 0,
            ease: "easeInOut"
          }}
        >
            <Image
                src="/eddie-horse.png"
                alt="Eddie Racing Horse"
                width={32}
                height={32}
                className="object-contain"
            />
        </motion.div>

        {/* Thinking Spinner Overlay */}
        <AnimatePresence>
          {currentState === 'thinking' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-blue-500/10 rounded-full flex items-center justify-center"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full"
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Analyzing Data Pulse */}
        <AnimatePresence>
          {currentState === 'analyzing' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 rounded-full"
            >
              <motion.div
                className="absolute inset-0 border-2 border-purple-400 rounded-full"
                animate={{
                  scale: [1, 1.8, 1],
                  opacity: [0.8, 0, 0.8]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeOut"
                }}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Excited Sparkle Particles */}
      <AnimatePresence>
        {currentState === 'excited' && (
          <>
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={`sparkle-${i}`}
                initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
                animate={{
                  opacity: [0, 1, 0.8, 1, 0],
                  scale: [0, 1.8, 1.2, 1.6, 0],
                  x: [0, Math.cos(i * 45 * Math.PI / 180) * 20],
                  y: [0, Math.sin(i * 45 * Math.PI / 180) * 20]
                }}
                transition={{
                  duration: 2,
                  delay: i * 0.1,
                  repeat: 2,
                  ease: "easeOut"
                }}
                className="absolute top-1/2 left-1/2 w-2 h-2 rounded-full bg-yellow-400"
                style={{ 
                  transform: 'translate(-50%, -50%)',
                  boxShadow: '0 0 8px #fbbf24'
                }}
              />
            ))}
            {/* Celebration Stars */}
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={`star-${i}`}
                initial={{ opacity: 0, scale: 0, x: 0, y: 0, rotate: 0 }}
                animate={{
                  opacity: [0, 1, 0],
                  scale: [0, 1.5, 0],
                  x: [0, (i - 1) * 18],
                  y: [0, -20 - i * 3],
                  rotate: [0, 360]
                }}
                transition={{
                  duration: 2.5,
                  delay: 0.8 + i * 0.2,
                  repeat: 1
                }}
                className="absolute top-1/2 left-1/2 text-lg"
              >
                ⭐
              </motion.div>
            ))}
          </>
        )}
      </AnimatePresence>

      {/* Analyzing Data Streams */}
      <AnimatePresence>
        {currentState === 'analyzing' && (
          <>
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={`stream-${i}`}
                initial={{ opacity: 0, x: -18 }}
                animate={{ 
                  opacity: [0, 1, 0.7, 0],
                  x: [-18, 28],
                  scaleY: [1, 1.5, 1]
                }}
                transition={{ 
                  duration: 2.5,
                  delay: i * 0.4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute w-1.5 h-0.5 rounded-full bg-purple-500"
                style={{ 
                  top: `${35 + i * 6}%`,
                  left: '0%',
                  boxShadow: '0 0 4px #8b5cf6'
                }}
              />
            ))}
          </>
        )}
      </AnimatePresence>

      {/* Racing Form Animation */}
      <AnimatePresence>
        {(currentState === 'thinking' || currentState === 'analyzing') && (
          <motion.div
            initial={{ opacity: 0, x: -15, rotate: -30, scale: 0.8 }}
            animate={{ 
              opacity: [0, 1, 0.9, 0],
              x: [-15, -10, -5, 5],
              rotate: [-30, -20, -10, 0],
              scale: [0.8, 1, 1.1, 1.3]
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeOut" }}
            className="absolute top-0 left-0 w-4 h-5 bg-white border-2 border-gray-700 rounded-sm shadow-lg"
          >
            <div className="p-0.5">
              <div className="w-full h-0.5 bg-red-500 rounded mb-0.5"></div>
              <div className="w-3/4 h-0.5 bg-gray-600 rounded mb-0.5"></div>
              <div className="w-1/2 h-0.5 bg-gray-400 rounded"></div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
// --- MAIN CHAT COMPONENT ---

// Define the props for our component
interface EddieChatProps {
  modelWeights: ModelWeights;
}

// Accept the modelWeights prop
export default function EddieChat({ modelWeights }: EddieChatProps): React.JSX.Element {
  const [message, setMessage] = useState('')
  
  // --- THIS IS THE FIX (Part 1) ---
  // Initialize the conversation as an empty array to prevent hydration mismatch.
  const [conversation, setConversation] = useState<Message[]>([])
  
  const [loading, setLoading] = useState(false)
  const [eddieState, setEddieState] = useState<'idle' | 'thinking' | 'excited' | 'analyzing'>('idle')

  // --- THIS IS THE FIX (Part 2) ---
  // Use useEffect to set the initial welcome message only on the client-side, after hydration.
  useEffect(() => {
    setConversation([
      {
        role: 'eddie',
        content: "Hey there! I'm Eddie. Adjust my analytical model above to change how I weigh different factors, then ask me anything about horse racing education!",
        timestamp: new Date()
      }
    ]);
  }, []); // The empty dependency array ensures this runs only once when the component mounts.

  const getEddieAnimationState = (userMessage: string): 'excited' | 'analyzing' | 'thinking' => {
    const lowerMessage = userMessage.toLowerCase();
    if (lowerMessage.includes('santa anita') || lowerMessage.includes('stakes') || lowerMessage.includes('great')) {
      return 'excited';
    } else if (lowerMessage.includes('track condition') || lowerMessage.includes('analyze') || lowerMessage.includes('data') || lowerMessage.includes('form')) {
      return 'analyzing';
    } else {
      return 'thinking';
    }
  };

  const sendMessage = async () => {
    if (!message.trim() || loading) return

    const userMessage: Message = {
      role: 'user',
      content: message.trim(),
      timestamp: new Date()
    }

    const newConversation = [...conversation, userMessage]
    setConversation(newConversation)
    setLoading(true)
    const animationState = getEddieAnimationState(userMessage.content);
    setEddieState(animationState);
    const currentMessage = message; // Capture message before clearing input
    setMessage('')

    // Use the askEddie helper and pass the modelWeights from props
    const responseContent = await askEddie(currentMessage, modelWeights);

    const eddieResponse: Message = {
      role: 'eddie',
      content: responseContent,
      timestamp: new Date()
    }
    
    setConversation([...newConversation, eddieResponse]);
    setLoading(false);
    setTimeout(() => setEddieState('idle'), 2000); 
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  return (
    <section className="max-w-4xl mx-auto px-4 py-8">
      <div className="bg-white border border-gray-200 rounded-2xl shadow-xl overflow-hidden backdrop-blur-lg">
        {/* Premium Chat Header with Animated Eddie */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-12 -translate-x-12"></div>
          <div className="relative flex items-center justify-between">
            <div className="flex items-center space-x-3">
              {/* Animated Eddie Avatar */}
              <div className="relative">
                <AnimatedEddieAvatar
                  isThinking={eddieState === 'thinking' || loading}
                  isExcited={eddieState === 'excited'}
                  isAnalyzing={eddieState === 'analyzing'}
                />
              </div>
              <div>
                <h2 className="text-xl font-bold">Chat with Eddie</h2>
                <p className="text-blue-100 text-sm">Your Premium Racing Assistant</p>
              </div>
            </div>
            <span className="inline-flex items-center bg-amber-400 text-amber-900 px-3 py-1 rounded-full text-xs font-bold tracking-wide">
              PREMIUM
            </span>
          </div>
        </div>

        {/* Chat Messages */}
        <div className="h-96 overflow-y-auto p-6 bg-gradient-to-b from-gray-50 to-white space-y-6">
          {conversation.map((msg, idx) => (
            <motion.div 
              key={idx} 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-[80%] ${msg.role === 'user' ? 'order-2' : 'order-1'}`}>
                {/* Message Bubble */}
                <div className={`${
                  msg.role === 'user' 
                    ? 'bg-blue-600 text-white rounded-2xl rounded-br-md shadow-lg' 
                    : 'bg-white text-slate-800 rounded-2xl rounded-bl-md shadow-md border border-gray-100'
                } p-4 relative`}>
                  {/* Eddie's accent border */}
                  {msg.role === 'eddie' && (
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-amber-400 to-blue-600 rounded-l-2xl"></div>
                  )}
                  <div className="font-semibold text-sm mb-2 opacity-80 flex items-center">
                    {msg.role === 'user' ? (
                      <>
                        <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center mr-2">
                          <span className="text-xs font-bold text-white">Y</span>
                        </div>
                        You
                      </>
                    ) : (
                      <>
                        <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center mr-2 border border-gray-300">
                          <Image
                            src="/eddie-horse.png" 
                            alt="Eddie" 
                            width={20}
                            height={20}
                            className="w-5 h-5 object-contain"
                          />
                        </div>
                        Eddie
                      </>
                    )}
                  </div>
                  <div className="leading-relaxed font-medium">
                    {msg.content}
                  </div>
                  <div className={`text-xs mt-3 opacity-60 ${msg.role === 'user' ? 'text-blue-100' : 'text-slate-500'}`}>
                    {msg.timestamp.toLocaleTimeString()}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}

          {loading && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex justify-start"
            >
              <div className="max-w-[80%]">
                <div className="bg-white text-slate-800 rounded-2xl rounded-bl-md shadow-md border border-gray-100 p-4 relative">
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-amber-400 to-blue-600 rounded-l-2xl"></div>
                  <div className="font-semibold text-sm mb-2 opacity-80 flex items-center">
                    <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center mr-2 border border-gray-300">
                      <Image
                        src="/eddie-horse.png" 
                        alt="Eddie" 
                        width={20}
                        height={20}
                        className="w-5 h-5 object-contain"
                      />
                    </div>
                    <span className="ml-2">Eddie</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="text-sm text-slate-600 font-medium">Eddie is analyzing racing data...</span>
                    <Loader2 className="w-4 h-4 animate-spin text-blue-500" />
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>

        {/* Premium Chat Input */}
        <div className="p-6 bg-white border-t border-gray-100">
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask Eddie about horse racing analysis..."
                className="w-full resize-none h-12 px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200 outline-none font-medium placeholder-gray-500"
                disabled={loading}
              />
            </div>
            <button
              onClick={sendMessage}
              disabled={loading || !message.trim()}
              className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 disabled:from-gray-300 disabled:to-gray-400 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-200 shadow-lg hover:shadow-xl disabled:shadow-none hover:-translate-y-0.5 disabled:translate-y-0 disabled:cursor-not-allowed flex items-center space-x-2"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Thinking...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Ask Eddie</span>
                </>
              )}
            </button>
          </div>
          <div className="mt-3 text-center">
            <span className="text-xs text-slate-500 font-medium">
              Eddie provides premium racing education - not betting advice
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}