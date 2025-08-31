// src/app/page.tsx - Updated to include the interactive EddieExperience component

import { EddieExperience } from '@/components/EddieExperience'
import { Metadata } from 'next'
import { CloudRain, Trophy, BarChart3, Activity, Target, TrendingUp } from 'lucide-react'

export const metadata: Metadata = {
  title: "Eddie's Racing Insights - Premium Horse Racing AI Assistant",
  description: "Get expert horse racing analysis and education from Eddie, your sophisticated AI racing assistant. Learn track conditions, jockey performance, speed figures, and racing strategies.",
  keywords: "horse racing, racing analysis, track conditions, jockey stats, speed figures, racing education, handicapping",
}

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Premium Header */}
      <header className="text-center py-16 px-4">
        <h1 className="font-serif font-bold text-4xl md:text-5xl text-slate-900 mb-6 relative">
          Eddie&apos;s Racing Insights
          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-2 w-16 h-1 bg-gradient-to-r from-amber-400 to-blue-600 rounded-full"></div>
        </h1>
        <p className="text-xl md:text-2xl text-slate-700 max-w-3xl mx-auto leading-relaxed mb-8 font-medium">
          Your sophisticated AI assistant for horse racing education. Get expert analysis, 
          track insights, and learn the sport from Eddie&apos;s decades of racing knowledge.
        </p>
        <div className="flex justify-center">
          <span className="inline-flex items-center bg-gradient-to-r from-amber-400 to-amber-500 text-amber-900 px-4 py-2 rounded-full text-sm font-bold uppercase tracking-wide shadow-lg">
            🏇 Premium Racing Education - AI Powered
          </span>
        </div>
      </header>
      
      {/* This is the new wrapper for all interactive components */}
      <div className="max-w-4xl mx-auto px-4">
        <EddieExperience />
      </div>
      
      {/* Premium Features Grid (No changes here) */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="font-serif font-bold text-3xl text-center mb-12 text-slate-900 relative">
          What Eddie Teaches You
          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-2 w-12 h-0.5 bg-gradient-to-r from-amber-400 to-blue-600 rounded-full"></div>
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="group bg-white border border-gray-200 rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-400 to-emerald-500"></div>
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mr-4">
                <CloudRain className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900">Track Conditions Mastery</h3>
            </div>
            <p className="text-slate-600 leading-relaxed">
              Learn how weather and track surface affect horse performance. 
              Understand fast, muddy, and turf conditions like a pro handicapper.
            </p>
          </div>
          
          {/* Card 2 */}
          <div className="group bg-white border border-gray-200 rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-400 to-orange-500"></div>
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center mr-4">
                <Trophy className="w-6 h-6 text-amber-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900">Jockey Performance Analytics</h3>
            </div>
            <p className="text-slate-600 leading-relaxed">
              Discover how jockey statistics, riding styles, and track 
              experience impact race outcomes. Master the human element.
            </p>
          </div>
          
          {/* Card 3 */}
          <div className="group bg-white border border-gray-200 rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 to-purple-500"></div>
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mr-4">
                <BarChart3 className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900">Speed Figure Analysis</h3>
            </div>
            <p className="text-slate-600 leading-relaxed">
              Master the art of reading speed figures, pace analysis, 
              and performance trends. Decode the numbers like an expert.
            </p>
          </div>
          
          {/* Card 4 */}
          <div className="group bg-white border border-gray-200 rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-400 to-pink-500"></div>
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mr-4">
                <Activity className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900">Training Reports</h3>
            </div>
            <p className="text-slate-600 leading-relaxed">
              Understand workout patterns, training schedules, and what 
              morning workouts reveal about form and fitness.
            </p>
          </div>
          
          {/* Card 5 */}
          <div className="group bg-white border border-gray-200 rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-400 to-rose-500"></div>
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center mr-4">
                <Target className="w-6 h-6 text-red-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900">Class Analysis</h3>
            </div>
            <p className="text-slate-600 leading-relaxed">
              Learn about claiming races, allowance conditions, stakes 
              races, and class levels. Understand the competition hierarchy.
            </p>
          </div>
          
          {/* Card 6 */}
          <div className="group bg-white border border-gray-200 rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-400 to-teal-500"></div>
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center mr-4">
                <TrendingUp className="w-6 h-6 text-emerald-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900">Form Study Excellence</h3>
            </div>
            <p className="text-slate-600 leading-relaxed">
              Analyze past performances, identify patterns, and spot 
              improving or declining horses. Read the racing form like a pro.
            </p>
          </div>
        </div>
      </section>

      {/* Premium Track Coverage (No changes here) */}
      <section className="py-16 bg-white">
        {/* ... your track coverage code ... */}
      </section>

      {/* Elegant Divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent my-16"></div>

      {/* Premium Footer (No changes here) */}
      <footer className="bg-slate-900 text-white py-12">
        {/* ... your footer code ... */}
      </footer>
    </div>
  )
}