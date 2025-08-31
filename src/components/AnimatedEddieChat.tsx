// components/AnimatedEddieChat.tsx - Energetic Eddie at the Racetrack
'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image'; // Import Next.js Image component
import { motion, AnimatePresence } from 'framer-motion';

interface AnimatedEddieChatProps {
  isThinking?: boolean;
  isExcited?: boolean;
  isAnalyzing?: boolean;
  hasNewMessage?: boolean;
}

export default function AnimatedEddieChat({ 
  isThinking = false, 
  isExcited = false, 
  isAnalyzing = false,
  hasNewMessage = false 
}: AnimatedEddieChatProps) {
  const [currentState, setCurrentState] = useState<'idle' | 'thinking' | 'excited' | 'analyzing'>('idle');

  useEffect(() => {
    if (isExcited) setCurrentState('excited');
    else if (isAnalyzing) setCurrentState('analyzing');
    else if (isThinking) setCurrentState('thinking');
    else setCurrentState('idle');
  }, [isThinking, isExcited, isAnalyzing]);

  return (
    <div className="relative w-16 h-16 mx-auto mb-4">
      {/* Main Eddie Avatar */}
      <motion.div
        className="relative w-16 h-16 rounded-full overflow-hidden border-4 border-amber-400 shadow-lg"
        animate={currentState}
        variants={{
          idle: {
            scale: 1,
            rotate: 0,
            borderColor: '#fbbf24', // amber-400
            boxShadow: '0 10px 25px rgba(251, 191, 36, 0.3)'
          },
          thinking: {
            scale: [1, 1.05, 1],
            rotate: [-2, 2, -2, 0],
            borderColor: '#3b82f6', // blue-500
            boxShadow: '0 10px 25px rgba(59, 130, 246, 0.4)',
            transition: {
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }
          },
          excited: {
            scale: [1, 1.2, 1.1, 1.2, 1],
            rotate: [-5, 5, -3, 3, 0],
            borderColor: '#10b981', // emerald-500
            boxShadow: '0 15px 35px rgba(16, 185, 129, 0.5)',
            transition: {
              duration: 0.8,
              repeat: 3,
              ease: "easeOut"
            }
          },
          analyzing: {
            scale: 1.05,
            borderColor: '#8b5cf6', // violet-500
            boxShadow: '0 10px 25px rgba(139, 92, 246, 0.4)',
            transition: {
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut"
            }
          }
        }}
      >
        {/* Eddie Favicon Image - Your actual favicon */}
        <Image 
          src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAAXNSR0IArs4c6QAACRJJREFUWEdt
l2uMJFUVx3/31q3q1/R09/T0zswOO5uBXYxheRoQUHAFXQ1u0BD9AsZnTPyEokGjEmOiwaAEH2iM
xmAETIxCYCWAWZBdBIm7LDuAILKBcdlZZpvZYd7T3dNdVVfOraqZ+WAnne6uqnse//M//3Na2efO
smgFYYz7dG8gtLiXkXsWPAWRhRhQ6XW5L4/J80ol9+SCfO/FYHRyT86J3dhCBPhiIHkpO7Ej8ZQ5
ccZIjNn0oHsyNbTZoYIOisk4x4gJqdkocZIl5OmNc1kCcl5syW9r0wDkkLwlYrkpD8lv+fSyLOVA
el0Oa3hovsitMw2WIo+hvpgvVue4obyUBNCJk0zluyAgdh1Km5B1ATy/w7psoxQyl32WhQSVOpbr
WVk8ONTK8Ylnh1laUwR9Hirn4RvLY7umOC/obiCaJeSqkyYl/pzdzQiI8UAnWbpoga5NspDI3Y2k
DMtac/HBEY7PapSvMDlNUDfkS4brhle4szENvfRsxhkxIdeyEqc0UPaFHXY9s4wZEp1DJTWS+na3
Y8ttk/3ccrCIiix+n6ZcBr+gyRUNfiPHY+8+wRnhWlrnNBmxIcTcTPQ4K0FGQuc4ZbwEIAf8lBdA
K7Tc3yxy04Eyc5Nd/C2G0lDAaAnytYCyWaMwNMDu6iI3F04mMGevLAlJKuuu9QAE/gz27EzWBUbT
iuH1lscPJms8+FJAeLzlggu25WAlpHNsBboxQTUgLBg+e43HXZfMg3SBlE6c2rS9xX9WZsnNtaFj
/KZeT1vEhpbfv1nix1MDLOd8ltrQnu7RfW7B1d4fzUEvIjCW0pYS9UaB2ciyfSTiW2fMcnW9Q7/z
lgYgPjJOiA+HgHBALkoQKn0wdorC7ybz3PjiIHGgyVU9B6nCsvD4HPHxFnq8hClC3Lacd+UQYawY
GC7x3NQSxUHN5aMRv2hMsVXUZ53Hkqgg41To/wQgvjUst2MufHiIqWXPHc43fCeWnlG0X14mPDoP
wwWU0QRbAwa2l/jA+8eYXlzmyAtL2AJsGQv41JZlbts6g5YSCALrHJCOywLI2JnxILbsP2G4Zl8N
G8ZoX+P1eY6Qpqjo/LdN9Px8Amc9jy5qcrWAaiVP2G+YO93Fq3oUtwUMVxVPXHiSES0anOnvBh8S
IXL9nbZIWqM7XszzjYMlbCdGiaSXNF7RoHKK3lyP8JUlWFhz5FJDBbzhPEYEKTB0VyN0TuPXDf11
jz9dMsMV5e6GurruEH0RBI6eZV19slngKGP53GN93HPYx3Yjd1tEShU8/KpHbyHCCyA80cI22wkS
tRyUAheIg9aANZq+8Rz3vuc0e7dIsGkHuBmR5J10gWNn2orAMzMeux8cJFroEa+EjvHytuJoNQQJ
ZCzvHHdfXYG5DhQCvLEiuZ15woWI7mtrqJLGHy/w6J5ZrqqkwpTJvKhrFG8KQIJI9fqrR/r55Qsl
4qUeth0h7aikAzyI32ijh5NMVV4Tz4eEs13MSA6vFmCqHt03u/SaXbyG765/9+Jlvr1tMYE9G0by
XfjtSuCUME5HZ8wNT9W4b6qI7UQOyrhrnXOBsDexBHmNt72AVzaE8yG2FRFsz+OVDDqA1YkWuu5R
EKEqGz6yrcN975oBrTd2g/VOlABcayRi1G5HXPrwEP9+23O/3QBbiTCDBhsreofmEo3PG9SA75xL
m+tB3yVgT3WwvkHVfbwBH28o4L07Y/527inM+kxJshe/GyTsOu3lRy8X+c6TZazcDBRmwBA2u8Sd
GNsKsW+tQb/vpqTyNbKDuCillTsROrTE/QGq5KH7PVTRUL6gyN273mJvub1pTGdKOJEi4LK17Prz
IP9pajeBvYqHqQmsmtaLK8Si+XKj7qNKJhnVPYuVurZjl9H3rmpz2zNFOgK36MdIjsI5RXaPdNg3
fiohv9hIFxRlj565zoG1GEZ/2+Dt6QiKGlM1Lgu/kqjh6v45p/0UTDJp3MxId8IY6nXNG59pcsU9
A0zMGFSfR35XCa/m4xfg8EUn2RKILG8WIuGAZNCLWLGKxm+20JnuJn1f1Oiihy576Iqhd6xFPLkK
xUQVE4KkxgJNpax5+NpZPv1QlePvTE8z6OM1Anc+NooDlze5rK+bdMPGTnimJZRhFLMUWrbeNczq
1BoEiWGVTwzlRgO6zR7dQwuQ0xuzPiPWagSVgPftsvQWIw6f9jFDwhXP8cjmNIc+eIrzS8LYdC5o
lZJQZNitzDEffrTO4/8EcilL8xpd9zGDgZPkzoH5jbVKWmlN6i9l8UCIV/G5dlubBydzqIJ2CegB
n3oNju1tJuNZll9Bz6mxcEDaUHTAWu6YKPL1BwrpYpo8rIQLDd/1effQkkPLGZDOkTYURHJeklnZ
8MPdy9xysI9IeJJLumHvOT32XZkOMLd9J7tBEoCwTy6EMbcfLXLzIyWY60JZaq0cAiI63qDPF/QM
L53UHJ726azESftJuYRYgcarGSavb/LNpyv88bWCk2NVMfzkymVu3NlKSCv8SVVX2SNnbsyCMOLL
T1T49T8CWOwlKNR8B61XNXh1n1vPn+OmoTlOLml+NlHijifziYhJ9r7morPhyMeb/PRfZb52pIaW
MlQ8HtnzNnsaKQHFv9uIJO9nx1O5S0by7YcFgaJsoEltB3xUxUdXpBsMhSHDS+e9zrZ8yFeeqvLz
g8HGItvnc+eeRb60Y4UPHRjm6akA3aedKL36ybc4q5DKfaYFrhKCgJDQqbHlkWOGj/2hCu0wgbff
OOGR+S5l0DXDr85u8vmRRS59YJhDkzrZ95WiMaQ4cf2bzHY02/8yhm3H6LpxQ+uN65pslQDkJWhl
u4lDQHYBgSWOufO5Ijfu70/IJWQTwpS8hNFKYUYD7t95go/WVxn76zinZoGOhYKComHveIt7L2hy
2f5RXlnwnZZU6jB1XRNZqpzzTdu6skekBMk0tHNdXn415u/TOZbXFMbG5LTlobUqUeRamq2FiO8P
n6LRZ3mtm+N0aIhDyUGR92LG8iFDpYh9CxVmYkMv8Di32uPq8dDNBVf7dQRkGDkOpFuxm9Xp6pyt
aZncbv5rJQbWDaXpbDLqyBsLKdPuyLIW1XR/glMJf6eV/wfcSyeXNSe9sgAAAABJRU5ErkJggg=="
          alt="Eddie"
          fill
          className="object-cover"
        />

        {/* Thinking Overlay */}
        <AnimatePresence>
          {currentState === 'thinking' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-blue-500/20 flex items-center justify-center"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="w-3 h-3 border-2 border-white border-t-transparent rounded-full"
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Excited Stars */}
        <AnimatePresence>
          {currentState === 'excited' && (
            <>
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
                  animate={{
                    opacity: [0, 1, 0],
                    scale: [0, 1.5, 0],
                    x: [0, (i - 1) * 20],
                    y: [0, -15 - i * 5]
                  }}
                  transition={{
                    duration: 1,
                    delay: i * 0.1,
                    repeat: 2
                  }}
                  className="absolute top-1/2 left-1/2 w-2 h-2 bg-yellow-400 rounded-full"
                  style={{
                    clipPath: 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)'
                  }}
                />
              ))}
            </>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Racing Props Around Eddie */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Racing Form Papers */}
        <AnimatePresence>
          {(currentState === 'thinking' || currentState === 'analyzing') && (
            <>
              <motion.div
                initial={{ opacity: 0, x: -30, rotate: -45 }}
                animate={{ 
                  opacity: [0, 1, 1, 0],
                  x: [-30, -25, -25, -20],
                  rotate: [-45, -30, -30, -15],
                }}
                exit={{ opacity: 0 }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute top-0 left-0 w-6 h-8 bg-white border border-gray-300 rounded-sm shadow-sm"
              >
                <div className="p-1">
                  <div className="w-full h-1 bg-gray-300 rounded mb-1"></div>
                  <div className="w-3/4 h-1 bg-gray-200 rounded mb-1"></div>
                  <div className="w-1/2 h-1 bg-gray-200 rounded"></div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30, rotate: 45 }}
                animate={{ 
                  opacity: [0, 1, 1, 0],
                  x: [30, 25, 25, 20],
                  rotate: [45, 30, 30, 15],
                }}
                exit={{ opacity: 0 }}
                transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                className="absolute top-2 right-0 w-6 h-8 bg-amber-50 border border-amber-300 rounded-sm shadow-sm"
              >
                <div className="p-1">
                  <div className="w-full h-1 bg-amber-300 rounded mb-1"></div>
                  <div className="w-3/4 h-1 bg-amber-200 rounded mb-1"></div>
                  <div className="w-1/2 h-1 bg-amber-200 rounded"></div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* Binoculars for Analyzing */}
        <AnimatePresence>
          {currentState === 'analyzing' && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ 
                opacity: [0, 1, 1, 0],
                y: [-20, -15, -15, -10],
                rotate: [0, -5, 5, 0]
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute -top-2 left-1/2 transform -translate-x-1/2"
            >
              <div className="w-8 h-3 bg-gray-800 rounded-full relative">
                <div className="absolute left-1 top-0.5 w-2 h-2 bg-blue-400 rounded-full opacity-60"></div>
                <div className="absolute right-1 top-0.5 w-2 h-2 bg-blue-400 rounded-full opacity-60"></div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Excited Confetti */}
        <AnimatePresence>
          {currentState === 'excited' && (
            <>
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={`confetti-${i}`}
                  initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
                  animate={{
                    opacity: [0, 1, 0],
                    scale: [0, 1, 0],
                    x: [0, (Math.random() - 0.5) * 60],
                    y: [0, -30 - Math.random() * 20]
                  }}
                  transition={{
                    duration: 1.5,
                    delay: i * 0.1,
                    repeat: 1
                  }}
                  className={`absolute top-1/2 left-1/2 w-1.5 h-1.5 rounded-full ${
                    ['bg-red-400', 'bg-blue-400', 'bg-green-400', 'bg-yellow-400', 'bg-purple-400', 'bg-pink-400'][i]
                  }`}
                />
              ))}
            </>
          )}
        </AnimatePresence>
      </div>

      {/* Speech Indicator */}
      <AnimatePresence>
        {hasNewMessage && currentState === 'idle' && (
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center"
          >
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
              className="w-3 h-3 bg-white rounded-full"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Track Oval Background (Subtle) */}
      <div className="absolute inset-0 -z-10 opacity-10">
        <svg viewBox="0 0 64 64" className="w-full h-full">
          <ellipse
            cx="32"
            cy="32"
            rx="30"
            ry="20"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeDasharray="4 4"
          />
        </svg>
      </div>
    </div>
  );
}