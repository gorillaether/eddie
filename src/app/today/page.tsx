// src/app/today/page.tsx - Eddie's Daily Racing Dashboard

import { Metadata } from 'next'
import Link from 'next/link' // Added for correct navigation
import { Calendar, Clock, Trophy, TrendingUp, Eye, Star, MapPin, Zap, AlertCircle, CheckCircle } from 'lucide-react'

export const metadata: Metadata = {
  title: "Today's Racing - Eddie's Daily Analysis",
  description: "Get Eddie's daily racing insights, featured races, track conditions, and educational analysis. Your daily companion for horse racing education.",
  keywords: "today racing, daily racing analysis, Eddie insights, track conditions, featured races, horse racing today",
}

// --- TYPE DEFINITIONS for our data ---
interface Contender {
  horse: string;
  odds: string;
  eddieNote: string;
}

interface FeaturedRace {
  id: string;
  trackCode: string;
  trackName: string;
  raceNumber: number;
  postTime: string;
  raceName: string;
  grade: string | null;
  distance: string;
  surface: string;
  purse?: string;
  stakes?: number;
  fieldSize?: number;
  trackCondition: string;
  eddieRating: number;
  eddieInsight: string;
  keyFactors: string[];
  contenders: Contender[];
}

interface RawRace {
  id: string;
  trackCode: string;
  trackName: string;
  raceNumber: number;
  postTime: string;
  raceName: string;
  distance: string;
  surface: string;
  stakes: number;
  grade: string | null;
  trackCondition: string;
}

// Today's date
const todayDate = new Date().toLocaleDateString('en-US', { 
  weekday: 'long', 
  year: 'numeric', 
  month: 'long', 
  day: 'numeric' 
})

// Server component that fetches real data (simulation)
async function getTodayRacingData(): Promise<{ success: boolean; races: RawRace[] } | null> {
  // This is a simulation. In production, you would fetch from your backend.
  return null;
}

async function getTrackConditions(): Promise<Record<string, { condition: string; temp: string; wind: string; updated: string }>> {
  // Simulation of track condition data
  return {
    'SA': { condition: 'Fast', temp: '72°F', wind: '5 mph SW', updated: new Date().toLocaleTimeString() },
    'GP': { condition: 'Fast', temp: '78°F', wind: '8 mph E', updated: new Date().toLocaleTimeString() },
    'CD': { condition: 'Fast', temp: '65°F', wind: '3 mph NW', updated: new Date().toLocaleTimeString() },
  }
}

// Sample racing data for fallback
const sampleRacingData: { success: boolean, races: RawRace[] } = {
  success: true,
  races: [
    { id: "SA_1_2025-08-01", trackCode: "SA", trackName: "Santa Anita", raceNumber: 1, postTime: "2025-08-01T19:21:02.804Z", raceName: "Maiden Special Weight", distance: "6 furlongs", surface: "dirt", stakes: 0, grade: null, trackCondition: "fast" },
    { id: "GP_1_2025-08-01", trackCode: "GP", trackName: "Gulfstream Park", raceNumber: 1, postTime: "2025-08-01T21:21:02.804Z", raceName: "Allowance Optional Claiming", distance: "1 mile", surface: "dirt", stakes: 0, grade: null, trackCondition: "good" }
  ]
}

// Additional featured races for demo
const additionalFeaturedRaces: FeaturedRace[] = [
  {
    id: 'SA_R8',
    trackCode: 'SA',
    trackName: 'Santa Anita',
    raceNumber: 8,
    postTime: '4:30 PM PST',
    raceName: 'San Antonio Stakes',
    grade: 'Grade 2',
    distance: '1 1/16 miles',
    surface: 'Dirt',
    purse: '$200,000',
    fieldSize: 9,
    trackCondition: 'Fast',
    eddieRating: 5,
    eddieInsight: "This is today's educational spotlight! The San Antonio Stakes is a perfect example of how class and speed figures interact. Watch for horses stepping up from allowance company - the class jump is significant. The 1 1/16 mile distance favors horses with tactical speed who can sit just off the pace.",
    keyFactors: [
      'Class relief for allowance graduates',
      'Tactical speed crucial at this distance',
      'Track bias favoring inside posts recently',
      'Trainer patterns important in graded stakes'
    ],
    contenders: [
      { horse: 'Thunder Bay', odds: '5/2', eddieNote: 'Improving speed figures, great jockey/trainer combo' },
      { horse: 'Desert Storm', odds: '7/2', eddieNote: 'Class dropper from Grade 1 company, dangerous' },
      { horse: 'Golden Gate', odds: '4/1', eddieNote: 'Local specialist, loves Santa Anita surface' }
    ]
  },
  {
    id: 'GP_R9',
    trackCode: 'GP',
    trackName: 'Gulfstream Park',
    raceNumber: 9,
    postTime: '5:15 PM EST',
    raceName: 'Allowance Optional Claiming',
    grade: 'Allowance',
    distance: '1 1/8 miles',
    surface: 'Dirt',
    purse: '$65,000',
    fieldSize: 8,
    trackCondition: 'Fast',
    eddieRating: 4,
    eddieInsight: "Great learning opportunity about pace analysis! This smaller field sets up perfectly for studying how pace scenarios develop. With only 8 horses, each horse's running style becomes more important. This is textbook handicapping material.",
    keyFactors: [
      'Small field increases pace importance',
      'Distance suits closers in this company',
      'Gulfstream bias has been neutral',
      'Allowance conditions level playing field'
    ],
    contenders: [
      { horse: 'Miami Thunder', odds: '3/1', eddieNote: 'Local speedster, sets the pace' },
      { horse: 'Tropical Storm', odds: '7/2', eddieNote: 'Strong closer, benefits from small field' },
      { horse: 'Ocean Breeze', odds: '4/1', eddieNote: 'Consistent performer, always tries hard' }
    ]
  },
  {
    id: 'CD_R7',
    trackCode: 'CD',
    trackName: 'Churchill Downs',
    raceNumber: 7,
    postTime: '4:45 PM EST',
    raceName: 'Maiden Special Weight',
    grade: 'Maiden',
    distance: '6 furlongs',
    surface: 'Dirt',
    purse: '$85,000',
    fieldSize: 12,
    trackCondition: 'Fast',
    eddieRating: 3,
    eddieInsight: "Maiden races are fantastic for education! These are horses trying to win their first race, so we focus on potential rather than proven ability. Look for improving workout patterns and good breeding. First-time starters with strong connections are always interesting.",
    keyFactors: [
      'First-time starters worth attention',
      'Workout patterns show improvement',
      'Breeding becomes important factor',
      'Churchill rewards early speed'
    ],
    contenders: [
      { horse: 'Bluegrass King', odds: '5/2', eddieNote: 'Debuting for top trainer, strong workouts' },
      { horse: 'Derby Dreams', odds: '3/1', eddieNote: 'Second start, showed promise first time' },
      { horse: 'Louisville Fire', odds: '6/1', eddieNote: 'Local connection, bred for sprint distance' }
    ]
  }
];

const eddiesDailyThoughts = {
  morning: "Good morning, racing fans! Today's card offers some excellent educational opportunities. The weather is cooperating across most tracks, which means we can focus on form analysis without worrying about surface changes. I'm particularly excited about the graded stakes action at Santa Anita - it's a perfect example of class handicapping in action.",
  keyTheme: "Today's theme is 'Class and Distance' - we'll see several horses trying new distances or class levels. This is where careful analysis really pays off in understanding the sport.",
  watchFor: [
    "Track biases developing as the day progresses",
    "How first-time starters perform with good connections",
    "Class relief patterns in allowance races",
    "Jockey/trainer combinations that consistently perform"
  ]
};

export default async function TodayPage() {
  const racingData = await getTodayRacingData();
  const trackConditions = await getTrackConditions();
  const displayData = racingData || sampleRacingData;

  const featuredRaces: FeaturedRace[] = displayData.races?.map((race: RawRace) => ({
    ...race,
    eddieRating: race.grade === 'Grade2' ? 5 : race.stakes > 50000 ? 4 : 3,
    eddieInsight: generateEddieInsight(race),
    keyFactors: generateKeyFactors(race),
    contenders: generateContenders(race)
  })) || [];

  const allFeaturedRaces = [...featuredRaces, ...additionalFeaturedRaces];

  return (
    <div className="min-h-screen py-8">
      <section className="max-w-6xl mx-auto px-4 mb-8">
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-2xl p-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-12 -translate-x-12"></div>
          <div className="relative">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center">
                <Calendar className="w-8 h-8 mr-3" />
                <h1 className="font-serif font-bold text-3xl md:text-4xl">Today&apos;s Racing</h1>
              </div>
              <div className="text-right">
                <div className="text-sm text-blue-100">
                  {racingData ? 'Live Data' : 'Educational Mode'}
                </div>
                <div className="font-bold">{new Date().toLocaleTimeString()}</div>
              </div>
            </div>
            <p className="text-xl text-blue-100 mb-6">{todayDate}</p>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
                <div className="flex items-center">
                  <Trophy className="w-6 h-6 mr-3" />
                  <div>
                    <div className="font-bold text-2xl">{allFeaturedRaces.length}</div>
                    <div className="text-sm text-blue-100">Races Today</div>
                  </div>
                </div>
              </div>
              <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
                <div className="flex items-center">
                  <MapPin className="w-6 h-6 mr-3" />
                  <div>
                    <div className="font-bold text-2xl">{Object.keys(trackConditions).length}</div>
                    <div className="text-sm text-blue-100">Active Tracks</div>
                  </div>
                </div>
              </div>
              <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
                <div className="flex items-center">
                  <Star className="w-6 h-6 mr-3" />
                  <div>
                    <div className="font-bold text-2xl">{allFeaturedRaces.length}</div>
                    <div className="text-sm text-blue-100">Featured Races</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {!racingData && (
        <section className="max-w-4xl mx-auto px-4 mb-8">
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
            <div className="flex items-center">
              <AlertCircle className="w-5 h-5 text-amber-600 mr-3" />
              <div>
                <h3 className="font-bold text-amber-900">Educational Mode</h3>
                <p className="text-amber-800 text-sm">Currently showing example races for educational purposes. Live racing data integration coming soon!</p>
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="max-w-4xl mx-auto px-4 mb-12">
        <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-lg">
          <div className="flex items-start space-x-4 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-amber-500 rounded-xl flex items-center justify-center flex-shrink-0">
              <span className="text-amber-900 font-bold text-lg">E</span>
            </div>
            <div>
              <h2 className="font-bold text-2xl text-slate-900 mb-2">Eddie&apos;s Morning Briefing</h2>
              <p className="text-slate-600 leading-relaxed">{eddiesDailyThoughts.morning}</p>
            </div>
          </div>
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-6 mb-6">
            <h3 className="font-bold text-lg text-amber-900 mb-3 flex items-center">
              <Zap className="w-5 h-5 mr-2" />
              Today&apos;s Educational Theme
            </h3>
            <p className="text-amber-800 leading-relaxed">{eddiesDailyThoughts.keyTheme}</p>
          </div>
          <div>
            <h3 className="font-bold text-lg text-slate-900 mb-4 flex items-center">
              <Eye className="w-5 h-5 mr-2" />
              What to Watch For Today
            </h3>
            <ul className="space-y-3">
              {eddiesDailyThoughts.watchFor.map((item, index) => (
                <li key={index} className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-slate-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 mb-12">
        <h2 className="font-serif font-bold text-3xl text-slate-900 mb-8 text-center relative">
          Live Track Conditions
          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-2 w-12 h-0.5 bg-gradient-to-r from-amber-400 to-blue-600 rounded-full"></div>
        </h2>
        <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-4">
          {Object.entries(trackConditions).map(([track, data]) => (
            <div key={track} className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow">
              <div className="text-center">
                <h3 className="font-bold text-lg text-slate-900 mb-2">{track}</h3>
                <div className={`inline-block px-3 py-1 rounded-full text-sm font-bold mb-3 ${
                  data.condition === 'Fast' ? 'bg-green-100 text-green-800' :
                  data.condition === 'Good' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-blue-100 text-blue-800'
                }`}>
                  {data.condition}
                </div>
                <div className="space-y-1 text-sm text-slate-600">
                  <div>{data.temp}</div>
                  <div>{data.wind}</div>
                  <div className="text-xs text-slate-500">{data.updated}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 mb-12">
        <h2 className="font-serif font-bold text-3xl text-slate-900 mb-8 text-center relative">
          Eddie&apos;s Featured Races
          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-2 w-12 h-0.5 bg-gradient-to-r from-amber-400 to-blue-600 rounded-full"></div>
        </h2>
        {allFeaturedRaces.length > 0 ? (
          <div className="space-y-8">
            {allFeaturedRaces.map((race) => (
              <RaceCard key={race.id} race={race} />
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <p className="text-slate-600">No races available at this time. Check back later for today&apos;s racing card!</p>
          </div>
        )}
      </section>

      <section className="max-w-4xl mx-auto px-4 text-center">
        <div className="bg-gradient-to-br from-blue-50 to-purple-50 border border-blue-200 rounded-2xl p-8 shadow-md relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 to-purple-500"></div>
          <h3 className="text-2xl font-bold mb-4 text-slate-900">Questions About Today&apos;s Races?</h3>
          <p className="text-slate-600 leading-relaxed mb-6 max-w-2xl mx-auto">
            Want to dive deeper into any of today&apos;s featured races? Ask me about specific horses, track conditions, 
            or handicapping strategies. I&apos;m here to help you learn!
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

function RaceCard({ race }: { race: FeaturedRace }) {
  const postTime = race.postTime.includes('T') 
    ? new Date(race.postTime).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', timeZoneName: 'short' })
    : race.postTime

  return (
    <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-lg">
      <div className="bg-gradient-to-r from-slate-100 to-gray-100 p-6 border-b border-gray-200">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center mb-2">
              <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-bold mr-3">
                Race {race.raceNumber}
              </span>
              <h3 className="font-bold text-xl text-slate-900">{race.raceName}</h3>
              {race.grade && (
                <span className="ml-3 bg-amber-500 text-white px-2 py-1 rounded text-xs font-bold">
                  {race.grade}
                </span>
              )}
            </div>
            <div className="flex items-center text-slate-600 mb-3">
              <MapPin className="w-4 h-4 mr-2" />
              <span className="font-medium mr-4">{race.trackName}</span>
              <Clock className="w-4 h-4 mr-2" />
              <span>{postTime}</span>
            </div>
            <div className="flex items-center space-x-6 text-sm text-slate-600">
              <span><strong>Distance:</strong> {race.distance}</span>
              <span><strong>Surface:</strong> {race.surface}</span>
              {race.stakes && race.stakes > 0 && <span><strong>Stakes:</strong> ${race.stakes.toLocaleString()}</span>}
              {race.purse && <span><strong>Purse:</strong> {race.purse}</span>}
              {race.fieldSize && <span><strong>Field:</strong> {race.fieldSize} horses</span>}
            </div>
          </div>
          <div className="flex items-center">
            {[...Array(race.eddieRating || 3)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-current text-amber-400" />
            ))}
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="mb-6">
          <div className="flex items-center mb-3">
            <div className="w-6 h-6 bg-gradient-to-br from-amber-400 to-amber-500 rounded-full flex items-center justify-center mr-2">
              <span className="text-xs font-bold text-amber-900">E</span>
            </div>
            <h4 className="font-bold text-lg text-slate-900">Eddie&apos;s Educational Analysis</h4>
          </div>
          <p className="text-slate-700 leading-relaxed italic bg-amber-50 p-4 rounded-lg border-l-4 border-amber-400">
            &quot;{race.eddieInsight}&quot;
          </p>
        </div>

        {race.keyFactors && (
          <div className="mb-6">
            <h4 className="font-bold text-lg text-slate-900 mb-3 flex items-center">
              <TrendingUp className="w-5 h-5 mr-2 text-blue-600" />
              Key Educational Factors
            </h4>
            <div className="grid md:grid-cols-2 gap-3">
              {race.keyFactors.map((factor, factorIndex) => (
                <div key={factorIndex} className="flex items-start">
                  <AlertCircle className="w-4 h-4 text-blue-600 mr-3 mt-1 flex-shrink-0" />
                  <span className="text-slate-700 text-sm">{factor}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {race.contenders && (
          <div>
            <h4 className="font-bold text-lg text-slate-900 mb-4 flex items-center">
              <Trophy className="w-5 h-5 mr-2 text-amber-600" />
              Educational Contenders Analysis
            </h4>
            <div className="grid md:grid-cols-3 gap-4">
              {race.contenders.map((contender, contenderIndex) => (
                <div key={contenderIndex} className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                  <div className="flex items-center justify-between mb-2">
                    <h5 className="font-bold text-slate-900">{contender.horse}</h5>
                    <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs font-bold">
                      {contender.odds}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">{contender.eddieNote}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function generateEddieInsight(race: RawRace): string {
  if (race.grade === 'Grade2') {
    return `This ${race.raceName} is an excellent educational opportunity! Graded stakes races like this showcase the highest level of competition. At ${race.distance}, we&apos;ll see how horses handle both the class level and the specific distance demands. The ${race.surface} surface at ${race.trackName} adds another layer of complexity to analyze.`
  }
  if (race.stakes > 50000) {
    return `A solid stakes race that demonstrates how purse money affects the quality of competition. The $${race.stakes.toLocaleString()} purse attracts horses moving up in class, which creates interesting handicapping scenarios for educational purposes.`
  }
  if (race.raceName.includes('Maiden')) {
    return `Maiden races are perfect for learning! These horses are trying to win their first race, so we focus on potential rather than proven ability. Look for improving workout patterns, good breeding, and strong connections.`
  }
  return `This ${race.raceName} offers great educational value for understanding how horses perform at ${race.distance} on ${race.surface}. The class level and track characteristics provide excellent learning opportunities.`
}

function generateKeyFactors(race: RawRace): string[] {
  const factors = []
  if (race.surface === 'dirt') {
    factors.push('Dirt track favors speed and early positioning')
  } else {
    factors.push('Turf racing requires different tactical approach')
  }
  if (race.distance.includes('mile')) {
    factors.push('Distance tests both speed and stamina')
  } else {
    factors.push('Sprint distance emphasizes early speed')
  }
  factors.push(`${race.trackName} track characteristics influence tactics`)
  factors.push('Class level determines competition quality')
  return factors
}

function generateContenders(race: RawRace): Contender[] {
  // Generate mock contenders for educational purposes
  return [
    { horse: 'Educational Example A', odds: '3/1', eddieNote: 'Shows improving speed figures and good recent form' },
    { horse: 'Learning Sample B', odds: '5/2', eddieNote: 'Strong connections and proven at this distance' },
    { horse: 'Study Case C', odds: '4/1', eddieNote: 'Class relief opportunity with tactical advantages' }
  ]
}