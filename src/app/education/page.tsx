// src/app/education/page.tsx - Complete Pure Tailwind Education Page
import { Metadata } from 'next'
import Link from 'next/link' // Import the Link component
import { Target, DollarSign, BarChart3, BookOpen, TrendingUp, Award, Zap, Star } from 'lucide-react'

export const metadata: Metadata = {
  title: "Eddie's Racing Academy - Learn Horse Racing Basics",
  description: "Learn horse racing fundamentals from Eddie. Understand bet types, racing terminology, and handicapping basics in simple, clear explanations.",
  keywords: "horse racing education, betting types, handicapping, racing basics, Eddie tutorial",
}

export default function EducationPage() {
  return (
    <div className="min-h-screen py-8 bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Hero Section */}
      <section className="max-w-4xl mx-auto px-4 text-center mb-12">
        <h1 className="font-serif font-bold text-4xl md:text-5xl text-slate-900 mb-6 relative">
          Eddie&apos;s Racing Academy
          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-2 w-16 h-1 bg-gradient-to-r from-amber-400 to-blue-600 rounded-full"></div>
        </h1>
        <p className="text-xl text-slate-700 max-w-2xl mx-auto leading-relaxed mb-8">
          Welcome to racing school! I&apos;m Eddie, and I&apos;ll teach you everything you need to know 
          about horse racing - from basic bet types to advanced handicapping concepts.
        </p>
        <div className="flex justify-center">
          <span className="inline-flex items-center bg-gradient-to-r from-amber-400 to-amber-500 text-amber-900 px-4 py-2 rounded-full text-sm font-bold uppercase tracking-wide shadow-lg">
            🎓 Learn from 40+ Years of Racing Experience
          </span>
        </div>
      </section>

      {/* Quick Navigation */}
      <section className="max-w-6xl mx-auto px-4 mb-12">
        <div className="grid md:grid-cols-4 gap-4">
          <Link href="#betting-basics" className="group bg-white border border-gray-200 rounded-xl p-6 text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:bg-green-200 transition-colors">
              <Target className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="font-semibold text-slate-900 text-sm uppercase tracking-wide">Betting Basics</h3>
          </Link>
          <Link href="#bet-types" className="group bg-white border border-gray-200 rounded-xl p-6 text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:bg-blue-200 transition-colors">
              <DollarSign className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="font-semibold text-slate-900 text-sm uppercase tracking-wide">Types of Bets</h3>
          </Link>
          <Link href="#handicapping" className="group bg-white border border-gray-200 rounded-xl p-6 text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:bg-purple-200 transition-colors">
              <BarChart3 className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="font-semibold text-slate-900 text-sm uppercase tracking-wide">Handicapping 101</h3>
          </Link>
          <Link href="#glossary" className="group bg-white border border-gray-200 rounded-xl p-6 text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
            <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:bg-amber-200 transition-colors">
              <BookOpen className="w-6 h-6 text-amber-600" />
            </div>
            <h3 className="font-semibold text-slate-900 text-sm uppercase tracking-wide">Racing Terms</h3>
          </Link>
        </div>
      </section>

      {/* Elegant Divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent my-16"></div>

      {/* Betting Basics Section */}
      <section id="betting-basics" className="max-w-4xl mx-auto px-4 mb-16">
        <h2 className="font-serif font-bold text-3xl text-slate-900 mb-8 relative">
          Betting Basics with Eddie
          <div className="absolute bottom-0 left-0 w-12 h-0.5 bg-gradient-to-r from-amber-400 to-blue-600 rounded-full translate-y-2"></div>
        </h2>
        
        <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-md mb-8 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-400 to-emerald-500"></div>
          <div className="flex items-start space-x-4 mb-6">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <Target className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900">First Things First</h3>
          </div>
          <div className="space-y-4 text-slate-600 leading-relaxed">
            <p>
              <strong className="text-slate-900">Hey there!</strong> Before we dive into bet types, let me share some wisdom from my decades 
              at the track. Successful horse racing is about <em>education and entertainment</em> - 
              understanding the sport makes it infinitely more enjoyable.
            </p>
            <p>
              <strong className="text-slate-900">Eddie&apos;s Golden Rule:</strong> Never wager more than you can afford to lose entirely. 
              Think of it like buying a ticket to a sporting event - you&apos;re paying for the excitement and education.
            </p>
            <p>
              <strong className="text-slate-900">Start Small:</strong> Begin with simple bets while you learn. Master the basics before 
              moving to complex exotic wagers. Rome wasn&apos;t built in a day, and neither is racing expertise!
            </p>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-md relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 to-purple-500"></div>
          <div className="flex items-start space-x-4 mb-6">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <BookOpen className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900">How to Read the Racing Form</h3>
          </div>
          <div className="space-y-4 text-slate-600 leading-relaxed">
            <p>The racing form is your roadmap! Here&apos;s what I look at first:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li><strong className="text-slate-900">Recent Results:</strong> Last 3-4 races tell the story</li>
              <li><strong className="text-slate-900">Class Level:</strong> Is the horse moving up or down in competition?</li>
              <li><strong className="text-slate-900">Speed Figures:</strong> Numbers that compare horses across different tracks</li>
              <li><strong className="text-slate-900">Jockey/Trainer:</strong> The human element matters enormously</li>
              <li><strong className="text-slate-900">Track Condition:</strong> Some horses love mud, others need firm footing</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Types of Bets Section */}
      <section id="bet-types" className="max-w-6xl mx-auto px-4 mb-16">
        <h2 className="font-serif font-bold text-3xl text-slate-900 mb-8 relative">
          Types of Bets - Eddie&apos;s Complete Guide
          <div className="absolute bottom-0 left-0 w-12 h-0.5 bg-gradient-to-r from-amber-400 to-blue-600 rounded-full translate-y-2"></div>
        </h2>

        {/* Straight Bets */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold mb-6 text-blue-600 flex items-center">
            <Award className="w-8 h-8 mr-3" />
            Straight Bets (Start Here!)
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            
            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-md hover:shadow-lg transition-all duration-300 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-400 to-emerald-500"></div>
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-xl font-bold text-slate-900">Win</h4>
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide">Easiest</span>
              </div>
              <div className="space-y-3 text-slate-600">
                <p><strong className="text-slate-900">What it is:</strong> Your horse must finish first</p>
                <p><strong className="text-slate-900">Eddie says:</strong> &quot;Perfect for beginners. Pick the horse you think will win and root for them to cross the finish line first!&quot;</p>
                <p><strong className="text-slate-900">Example:</strong> $2 to Win on Horse #5 pays $8 if they win (4-to-1 odds)</p>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-md hover:shadow-lg transition-all duration-300 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-400 to-orange-500"></div>
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-xl font-bold text-slate-900">Place</h4>
                <span className="bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide">Safe</span>
              </div>
              <div className="space-y-3 text-slate-600">
                <p><strong className="text-slate-900">What it is:</strong> Your horse must finish first or second</p>
                <p><strong className="text-slate-900">Eddie says:</strong> &quot;More forgiving than Win bets. Great for horses you like but aren&apos;t 100% confident about.&quot;</p>
                <p><strong className="text-slate-900">Payout:</strong> Lower than Win, but higher chance of success</p>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-md hover:shadow-lg transition-all duration-300 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 to-cyan-500"></div>
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-xl font-bold text-slate-900">Show</h4>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide">Conservative</span>
              </div>
              <div className="space-y-3 text-slate-600">
                <p><strong className="text-slate-900">What it is:</strong> Your horse must finish first, second, or third</p>
                <p><strong className="text-slate-900">Eddie says:</strong> &quot;The safest straight bet. Good for expensive favorites or when you want to play it safe.&quot;</p>
                <p><strong className="text-slate-900">Payout:</strong> Lowest, but most likely to cash</p>
              </div>
            </div>
          </div>
        </div>

        {/* Exotic Bets */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold mb-6 text-purple-600 flex items-center">
            <Zap className="w-8 h-8 mr-3" />
            Exotic Bets (More Advanced)
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            
            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-md hover:shadow-lg transition-all duration-300 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-400 to-pink-500"></div>
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-xl font-bold text-slate-900">Exacta</h4>
                <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide">Popular</span>
              </div>
              <div className="space-y-3 text-slate-600">
                <p><strong className="text-slate-900">What it is:</strong> Pick the first two finishers in exact order</p>
                <p><strong className="text-slate-900">Eddie&apos;s tip:</strong> &quot;Look for a strong favorite and a longshot. The favorite on top, longshot to place.&quot;</p>
                <p><strong className="text-slate-900">Minimum:</strong> Usually $2</p>
                <p><strong className="text-slate-900">Strategy:</strong> Box your top 2-3 horses for better coverage</p>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-md hover:shadow-lg transition-all duration-300 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-400 to-teal-500"></div>
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-xl font-bold text-slate-900">Quinella</h4>
                <span className="bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide">Easier</span>
              </div>
              <div className="space-y-3 text-slate-600">
                <p><strong className="text-slate-900">What it is:</strong> Pick the first two finishers in any order</p>
                <p><strong className="text-slate-900">Eddie says:</strong> &quot;Like Exacta but more forgiving. Your two horses just need to finish 1-2.&quot;</p>
                <p><strong className="text-slate-900">Payout:</strong> Usually less than Exacta, but easier to hit</p>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-md hover:shadow-lg transition-all duration-300 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-400 to-rose-500"></div>
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-xl font-bold text-slate-900">Trifecta</h4>
                <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide">Challenging</span>
              </div>
              <div className="space-y-3 text-slate-600">
                <p><strong className="text-slate-900">What it is:</strong> Pick the first three finishers in exact order</p>
                <p><strong className="text-slate-900">Eddie&apos;s advice:</strong> &quot;Big payouts but tough to hit. Use small amounts and consider keying your top choice.&quot;</p>
                <p><strong className="text-slate-900">Boxing strategy:</strong> Box 4-5 horses but gets expensive quickly</p>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-md hover:shadow-lg transition-all duration-300 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-yellow-400 to-amber-500"></div>
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-xl font-bold text-slate-900">Superfecta</h4>
                <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide">Jackpot</span>
              </div>
              <div className="space-y-3 text-slate-600">
                <p><strong className="text-slate-900">What it is:</strong> Pick the first four finishers in exact order</p>
                <p><strong className="text-slate-900">Eddie says:</strong> &quot;The lottery ticket of horse racing. Huge payouts but extremely difficult.&quot;</p>
                <p><strong className="text-slate-900">Best approach:</strong> Small wagers on big days with full fields</p>
              </div>
            </div>
          </div>
        </div>

        {/* Multi-Race Bets */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold mb-6 text-green-600 flex items-center">
            <TrendingUp className="w-8 h-8 mr-3" />
            Multi-Race Bets (Big Payouts)
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            
            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-md hover:shadow-lg transition-all duration-300 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-400 to-emerald-500"></div>
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-xl font-bold text-slate-900">Daily Double</h4>
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide">Good Value</span>
              </div>
              <div className="space-y-3 text-slate-600">
                <p><strong className="text-slate-900">What it is:</strong> Pick winners of two consecutive races</p>
                <p><strong className="text-slate-900">Eddie&apos;s strategy:</strong> &quot;Great value play. Use a strong opinion in one race and spread in the other.&quot;</p>
                <p><strong className="text-slate-900">Typical minimum:</strong> $2</p>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-md hover:shadow-lg transition-all duration-300 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 to-cyan-500"></div>
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-xl font-bold text-slate-900">Pick 3</h4>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide">Sweet Spot</span>
              </div>
              <div className="space-y-3 text-slate-600">
                <p><strong className="text-slate-900">What it is:</strong> Pick winners of three consecutive races</p>
                <p><strong className="text-slate-900">Eddie says:</strong> &quot;My favorite multi-race bet. Manageable combinations with nice payouts.&quot;</p>
                <p><strong className="text-slate-900">Strategy:</strong> Single your strongest opinion, spread the others</p>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-md hover:shadow-lg transition-all duration-300 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-400 to-violet-500"></div>
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-xl font-bold text-slate-900">Pick 4</h4>
                <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide">Advanced</span>
              </div>
              <div className="space-y-3 text-slate-600">
                <p><strong className="text-slate-900">What it is:</strong> Pick winners of four consecutive races</p>
                <p><strong className="text-slate-900">Eddie&apos;s advice:</strong> &quot;Challenging but rewarding. Look for carryovers for extra value.&quot;</p>
                <p><strong className="text-slate-900">Approach:</strong> Use key horses and spread strategically</p>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-md hover:shadow-lg transition-all duration-300 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-rose-400 to-pink-500"></div>
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-xl font-bold text-slate-900">Pick 6</h4>
                <span className="bg-rose-100 text-rose-800 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide">Lottery</span>
              </div>
              <div className="space-y-3 text-slate-600">
                <p><strong className="text-slate-900">What it is:</strong> Pick winners of six consecutive races</p>
                <p><strong className="text-slate-900">Eddie says:</strong> &quot;The ultimate challenge. Life-changing payouts but extremely difficult.&quot;</p>
                <p><strong className="text-slate-900">Reality check:</strong> Play for fun with small amounts</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Eddie's Betting Wisdom */}
      <section className="max-w-4xl mx-auto px-4 mb-16">
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200 rounded-2xl p-8 shadow-md relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 to-indigo-500"></div>
          <div className="flex items-start space-x-4 mb-6">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <Star className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-2xl font-bold text-blue-900">Eddie&apos;s Betting Wisdom</h3>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h4 className="font-bold text-lg mb-4 text-green-700 flex items-center">
                <Target className="w-5 h-5 mr-2" />
                Smart Strategies
              </h4>
              <ul className="space-y-3 text-slate-700">
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  Start with Win/Place/Show bets
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  Learn one bet type thoroughly before moving on
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  Focus on shorter fields (8 horses or less)
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  Use small amounts while learning
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-4 text-red-700 flex items-center">
                <Zap className="w-5 h-5 mr-2" />
                Common Mistakes
              </h4>
              <ul className="space-y-3 text-slate-700">
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  Betting too much too soon
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  Chasing losses with bigger bets
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  Ignoring track conditions
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  Not understanding the odds
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA to Chat with Eddie */}
      <section className="max-w-4xl mx-auto px-4 text-center">
        <div className="bg-gradient-to-br from-blue-50 to-purple-50 border border-blue-200 rounded-2xl p-8 shadow-md relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 to-purple-500"></div>
          <h3 className="text-2xl font-bold mb-4 text-slate-900">Questions About Betting?</h3>
          <p className="text-slate-600 leading-relaxed mb-6 max-w-2xl mx-auto">
            I&apos;m here to help! Head back to the chat and ask me anything about bet types, 
            strategies, or specific races. I love talking racing!
          </p>
          <Link href="/" className="inline-flex items-center bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-4 rounded-xl font-semibold transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5">
            <div className="w-6 h-6 bg-white/20 rounded-lg flex items-center justify-center mr-3">
              <span className="text-sm">💬</span>
            </div>
            Chat with Eddie
          </Link>
        </div>
      </section>
    </div>
  )
}