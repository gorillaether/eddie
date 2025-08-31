// components/EnhancedChatInterface.tsx - Chat with Animated Eddie
'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import AnimatedEddieChat from './AnimatedEddieChat';

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

export default function EnhancedChatInterface() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [eddieState, setEddieState] = useState<'idle' | 'thinking' | 'excited' | 'analyzing'>('idle');

  // Eddie's responses with different animation triggers
  const getEddieResponse = async (userMessage: string): Promise<{ text: string; state: 'excited' | 'analyzing' | 'thinking' }> => {
    const lowerMessage = userMessage.toLowerCase();
    
    // Determine Eddie's mood based on message content
    if (lowerMessage.includes('santa anita') || lowerMessage.includes('stakes') || lowerMessage.includes('winner')) {
      return {
        text: "Great question about Santa Anita! That track has some unique characteristics that create exciting racing scenarios. The downhill turf course is legendary!",
        state: 'excited'
      };
    } else if (lowerMessage.includes('track condition') || lowerMessage.includes('analyze') || lowerMessage.includes('data')) {
      return {
        text: "Let me analyze the current track conditions for you. I'm checking the latest data across all major tracks...",
        state: 'analyzing'
      };
    } else if (lowerMessage.includes('jockey') || lowerMessage.includes('trainer') || lowerMessage.includes('form')) {
      return {
        text: "Excellent focus on the connections! Jockey and trainer statistics are crucial factors in race analysis. Let me think about the key patterns...",
        state: 'thinking'
      };
    } else {
      return {
        text: "That's a thoughtful racing question! The key to good handicapping is understanding how multiple factors work together. What specific aspect interests you most?",
        state: 'thinking'
      };
    }
  };

  const handleSendMessage = async () => {
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      isUser: true,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsLoading(true);

    // Get response and set Eddie's animation state
    const response = await getEddieResponse(inputText);
    setEddieState(response.state);

    // Simulate processing time
    setTimeout(() => {
      const eddieMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: response.text,
        isUser: false,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, eddieMessage]);
      setIsLoading(false);
      
      // Reset Eddie to idle after showing excitement/analysis
      setTimeout(() => setEddieState('idle'), 3000);
    }, 2000);
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* Chat Header with Animated Eddie */}
      <div className="bg-gradient-to-r from-amber-50 to-blue-50 rounded-t-2xl p-6 border-b border-gray-200">
        <div className="text-center">
          <AnimatedEddieChat
            isThinking={eddieState === 'thinking' || isLoading}
            isExcited={eddieState === 'excited'}
            isAnalyzing={eddieState === 'analyzing'}
            hasNewMessage={messages.length > 0 && !messages[messages.length - 1]?.isUser}
          />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Chat with Eddie</h2>
          <p className="text-gray-600">Your energetic racing analysis companion</p>
        </div>
      </div>

      {/* Chat Messages */}
      <div className="bg-white border-x border-gray-200 h-96 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 && (
          <div className="text-center text-gray-500 mt-8">
            <p className="mb-2">👋 Hey there! I&apos;m Eddie, ready to help with racing analysis!</p>
            <p className="text-sm">Ask me about tracks, horses, jockeys, or any racing concepts!</p>
          </div>
        )}

        {messages.map((message) => (
          <motion.div
            key={message.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl ${
              message.isUser 
                ? 'bg-blue-500 text-white' 
                : 'bg-amber-100 text-gray-900 border border-amber-200'
            }`}>
              {!message.isUser && (
                <div className="flex items-center mb-1">
                  <div className="w-4 h-4 bg-amber-400 rounded-full mr-2 flex items-center justify-center">
                    <span className="text-xs font-bold text-amber-900">E</span>
                  </div>
                  <span className="text-xs font-semibold text-amber-700">Eddie</span>
                </div>
              )}
              <p className="text-sm">{message.text}</p>
            </div>
          </motion.div>
        ))}

        {/* Loading Message */}
        {isLoading && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-start"
          >
            <div className="bg-amber-100 border border-amber-200 rounded-2xl px-4 py-2 max-w-xs">
              <div className="flex items-center">
                <div className="w-4 h-4 bg-amber-400 rounded-full mr-2 flex items-center justify-center">
                  <span className="text-xs font-bold text-amber-900">E</span>
                </div>
                <div className="flex space-x-1">
                  <motion.div
                    animate={{ opacity: [1, 0.3, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: 0 }}
                    className="w-2 h-2 bg-amber-500 rounded-full"
                  />
                  <motion.div
                    animate={{ opacity: [1, 0.3, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
                    className="w-2 h-2 bg-amber-500 rounded-full"
                  />
                  <motion.div
                    animate={{ opacity: [1, 0.3, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: 1 }}
                    className="w-2 h-2 bg-amber-500 rounded-full"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Chat Input */}
      <div className="bg-gray-50 rounded-b-2xl border-x border-b border-gray-200 p-4">
        <div className="flex space-x-2">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Ask Eddie about racing..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
            disabled={isLoading}
          />
          <button
            onClick={handleSendMessage}
            disabled={isLoading || !inputText.trim()}
            className="px-6 py-2 bg-amber-500 hover:bg-amber-600 disabled:bg-gray-300 text-white font-semibold rounded-xl transition-colors focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
          >
            Send
          </button>
        </div>
        
        {/* Quick Questions */}
        <div className="mt-3 flex flex-wrap gap-2">
          {[
            "What's happening at Santa Anita?",
            "Analyze track conditions",
            "Tell me about jockey stats",
            "What makes a good horse?"
          ].map((question) => (
            <button
              key={question}
              onClick={() => setInputText(question)}
              className="text-xs px-3 py-1 bg-white border border-gray-300 rounded-full hover:bg-amber-50 hover:border-amber-300 transition-colors"
              disabled={isLoading}
            >
              {question}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}