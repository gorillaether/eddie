// src/app/tracks/page.tsx - Eddie's Track Insights
import { Metadata } from 'next'
import Link from 'next/link' // Import the Link component
import { MapPin, Trophy, Users, TrendingUp, Star, Info } from 'lucide-react' // Removed unused Clock, Zap

export const metadata: Metadata = {
  title: "Track Insights - Eddie's Racing Analysis",
  description: "Get Eddie's expert insights on major racing tracks. Learn track characteristics, conditions, and winning strategies for Churchill Downs, Belmont, Santa Anita, and more.",
  keywords: "horse racing tracks, track conditions, Eddie insights, Churchill Downs, Belmont Park, Santa Anita, track analysis",
}

// Track data with Eddie's insights
const trackData = [
  {
    id: 'CD',
    name: 'Churchill Downs',
    location: 'Louisville, Kentucky',
    surface: 'Dirt',
    distance: '1 mile',
    established: '1875',
    famousRace: 'Kentucky Derby',
    currentCondition: 'Fast',
    eddieRating: 5,
    characteristics: [
      'Favors speed and early pace',
      'Inside posts have slight advantage',
      'Weather can change conditions quickly',
      'Historic Twin Spires venue'
    ],
    eddieInsight: "The most exciting two minutes in sports! Churchill&apos;s dirt track rewards horses that can handle the pressure and get out fast. I've seen countless Derby dreams made and broken here. The key is watching how horses handle the crowd noise during morning workouts.",
    recentStats: {
      races: 156,
      avgField: 9.2,
      favorites: '34%',
      outsiders: '12%'
    },
    gradient: 'from-rose-400 to-rose-600'
  },
  {
    id: 'BEL',
    name: 'Belmont Park',
    location: 'Elmont, New York',
    surface: 'Dirt',
    distance: '1.5 miles',
    established: '1905',
    famousRace: 'Belmont Stakes',
    currentCondition: 'Fast',
    eddieRating: 5,
    characteristics: [
      'Longest dirt track in North America',
      'Tests stamina and staying power',
      'Wide sweeping turns',
      'Big Sandy track surface'
    ],
    eddieInsight: "Big Sandy is the ultimate test of a thoroughbred&apos;s heart. At a mile and a half, this track separates the true champions from the pretenders. I always look for horses with strong late pace figures and proven stamina when handicapping Belmont.",
    recentStats: {
      races: 142,
      avgField: 8.7,
      favorites: '29%',
      outsiders: '15%'
    },
    gradient: 'from-blue-400 to-blue-600'
  },
  {
    id: 'SA',
    name: 'Santa Anita',
    location: 'Arcadia, California',
    surface: 'Dirt/Turf',
    distance: '1 mile',
    established: '1934',
    famousRace: 'Santa Anita Derby',
    currentCondition: 'Fast',
    eddieRating: 4,
    characteristics: [
      'Unique downhill turf course',
      'Mountain backdrop creates wind patterns',
      'Two distinct racing surfaces',
      'Early speed advantage on dirt'
    ],
    eddieInsight: "Santa Anita&apos;s beauty is matched by its complexity. The downhill turf course is unlike anywhere else - European-style runners often excel here. On the dirt, watch for horses that can handle the early pace battle that typically develops.",
    recentStats: {
      races: 134,
      avgField: 8.9,
      favorites: '31%',
      outsiders: '13%'
    },
    gradient: 'from-amber-400 to-orange-500'
  },
  {
    id: 'GP',
    name: 'Gulfstream Park',
    location: 'Hallandale Beach, Florida',
    surface: 'Dirt/Turf',
    distance: '1 1/8 miles',
    established: '1939',
    famousRace: 'Florida Derby',
    currentCondition: 'Fast',
    eddieRating: 4,
    characteristics: [
      'Humid subtropical climate',
      'Consistent fast track conditions',
      'Strong winter racing circuit',
      'Synthetic Tapeta training track'
    ],
    eddieInsight: "Florida&apos;s premier winter destination for racing. The humidity and heat can affect horses not used to the climate. I pay special attention to how northern horses adapt during their first few starts here. Local shippers often have a big edge.",
    recentStats: {
      races: 128,
      avgField: 9.1,
      favorites: '33%',
      outsiders: '11%'
    },
    gradient: 'from-emerald-400 to-teal-500'
  },
  {
    id: 'SAR',
    name: 'Saratoga',
    location: 'Saratoga Springs, New York',
    surface: 'Dirt/Turf',
    distance: '1 1/8 miles',
    established: '1863',
    famousRace: 'Travers Stakes',
    currentCondition: 'Fast',
    eddieRating: 5,
    characteristics: [
      'Historic &quot;Graveyard of Favorites&quot;',
      'Unique inner turf course',
      'Summer meet atmosphere',
      'Challenging for betting favorites'
    ],
    eddieInsight: "The Spa! Where upsets happen and legends are born. Saratoga&apos;s unique energy can rattle even the best horses. I love finding longshots here because the track&apos;s history shows that anything can happen. The turf course is particularly tricky.",
    recentStats: {
      races: 89,
      avgField: 8.4,
      favorites: '26%',
      outsiders: '18%'
    },
    gradient: 'from-purple-400 to-purple-600'
  },
  {
    id: 'DMR',
    name: 'Del Mar',
    location: 'Del Mar, California',
    surface: 'Dirt/Turf',
    distance: '1 mile',
    established: '1937',
    famousRace: 'Pacific Classic',
    currentCondition: 'Firm',
    eddieRating: 4,
    characteristics: [
      'Ocean-influenced climate',
      'Polytrack synthetic surface',
      'Consistent weather conditions',
      'European-style turf course'
    ],
    eddieInsight: "Where the turf meets the surf! Del Mar&apos;s ocean breeze and synthetic surface create unique conditions. Horses that excel on Polytrack often have an edge here. The consistent weather means form holds up well, making it great for systematic handicapping.",
    recentStats: {
      races: 76,
      avgField: 8.6,
      favorites: '35%',
      outsiders: '9%'
    },
    gradient: 'from-cyan-400 to-blue-500'
  }
]

export default function TracksPage() {
  return (
    <div className="min-h-screen py-8">
      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-4 text-center mb-12">
        <h1 className="font-serif font-bold text-4xl md:text-5xl text-slate-900 mb-6 relative">
          Eddie&apos;s Track Insights
          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-2 w-16 h-1 bg-gradient-to-r from-amber-400 to-blue-600 rounded-full"></div>
        </h1>
        <p className="text-xl text-slate-700 max-w-3xl mx-auto leading-relaxed mb-8">
          Get my insider perspective on America&apos;s premier racing venues. Each track has its own personality, 
          quirks, and winning strategies. Let me share what I&apos;ve learned from decades of studying these magnificent courses.
        </p>
        <div className="flex justify-center">
          <span className="inline-flex items-center bg-gradient-to-r from-amber-400 to-amber-500 text-amber-900 px-4 py-2 rounded-full text-sm font-bold uppercase tracking-wide shadow-lg">
            🏁 Premium Track Analysis & Insights
          </span>
        </div>
      </section>

      {/* Quick Stats Overview */}
      <section className="max-w-6xl mx-auto px-4 mb-12">
        <div className="grid md:grid-cols-4 gap-6">
          <div className="bg-white border border-gray-200 rounded-xl p-6 text-center shadow-sm">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-3">
              <MapPin className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="font-bold text-2xl text-slate-900 mb-1">6</h3>
            <p className="text-sm text-slate-600 uppercase tracking-wide font-medium">Premier Tracks</p>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-6 text-center shadow-sm">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-3">
              <Trophy className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="font-bold text-2xl text-slate-900 mb-1">12</h3>
            <p className="text-sm text-slate-600 uppercase tracking-wide font-medium">Grade 1 Races</p>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-6 text-center shadow-sm">
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mx-auto mb-3">
              <Users className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="font-bold text-2xl text-slate-900 mb-1">150+</h3>
            <p className="text-sm text-slate-600 uppercase tracking-wide font-medium">Racing Days</p>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-6 text-center shadow-sm">
            <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center mx-auto mb-3">
              <TrendingUp className="w-6 h-6 text-amber-600" />
            </div>
            <h3 className="font-bold text-2xl text-slate-900 mb-1">40+</h3>
            <p className="text-sm text-slate-600 uppercase tracking-wide font-medium">Years Experience</p>
          </div>
        </div>
      </section>

      {/* Elegant Divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent my-16"></div>

      {/* Track Cards */}
      <section className="max-w-6xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-8">
          {trackData.map((track) => (
            <div key={track.id} className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              {/* Track Header */}
              <div className={`bg-gradient-to-r ${track.gradient} p-6 text-white relative overflow-hidden`}>
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16"></div>
                <div className="relative flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold mb-2">{track.name}</h3>
                    <div className="flex items-center text-white/90 mb-2">
                      <MapPin className="w-4 h-4 mr-2" />
                      <span className="text-sm">{track.location}</span>
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-white/80">
                      <span>{track.surface}</span>
                      <span>•</span>
                      <span>{track.distance}</span>
                      <span>•</span>
                      <span>Est. {track.established}</span>
                    </div>
                  </div>
                  <div className="flex flex-col items-end">
                    <div className="flex items-center mb-2">
                      {[...Array(track.eddieRating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current text-yellow-300" />
                      ))}
                    </div>
                    <div className={`px-3 py-1 rounded-full text-xs font-bold tracking-wide ${
                      track.currentCondition === 'Fast' ? 'bg-green-500' : 
                      track.currentCondition === 'Good' ? 'bg-yellow-500' : 'bg-blue-500'
                    } text-white`}>
                      {track.currentCondition}
                    </div>
                  </div>
                </div>
              </div>

              {/* Track Content */}
              <div className="p-6">
                {/* Famous Race */}
                <div className="mb-6">
                  <div className="flex items-center mb-3">
                    <Trophy className="w-5 h-5 text-amber-600 mr-2" />
                    <h4 className="font-bold text-lg text-slate-900">Signature Race</h4>
                  </div>
                  <p className="text-slate-700 font-medium">{track.famousRace}</p>
                </div>

                {/* Track Characteristics */}
                <div className="mb-6">
                  <div className="flex items-center mb-3">
                    <Info className="w-5 h-5 text-blue-600 mr-2" />
                    <h4 className="font-bold text-lg text-slate-900">Key Characteristics</h4>
                  </div>
                  <ul className="space-y-2">
                    {track.characteristics.map((char, index) => (
                      <li key={index} className="flex items-start">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        <span className="text-slate-600 text-sm">{char}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Eddie's Insight */}
                <div className="mb-6">
                  <div className="flex items-center mb-3">
                    <div className="w-6 h-6 bg-gradient-to-br from-amber-400 to-amber-500 rounded-full flex items-center justify-center mr-2">
                      <span className="text-xs font-bold text-amber-900">E</span>
                    </div>
                    <h4 className="font-bold text-lg text-slate-900">Eddie&apos;s Insight</h4>
                  </div>
                  <p className="text-slate-700 leading-relaxed italic bg-gray-50 p-4 rounded-lg border-l-4 border-amber-400">
                    &quot;{track.eddieInsight}&quot;
                  </p>
                </div>

                {/* Recent Performance Stats */}
                <div className="border-t border-gray-100 pt-6">
                  <div className="flex items-center mb-3">
                    <TrendingUp className="w-5 h-5 text-green-600 mr-2" />
                    <h4 className="font-bold text-lg text-slate-900">Recent Stats</h4>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="text-center">
                      <div className="font-bold text-lg text-slate-900">{track.recentStats.races}</div>
                      <div className="text-xs text-slate-600 uppercase tracking-wide">Races</div>
                    </div>
                    <div className="text-center">
                      <div className="font-bold text-lg text-slate-900">{track.recentStats.avgField}</div>
                      <div className="text-xs text-slate-600 uppercase tracking-wide">Avg Field</div>
                    </div>
                    <div className="text-center">
                      <div className="font-bold text-lg text-green-600">{track.recentStats.favorites}</div>
                      <div className="text-xs text-slate-600 uppercase tracking-wide">Fav Win %</div>
                    </div>
                    <div className="text-center">
                      <div className="font-bold text-lg text-purple-600">{track.recentStats.outsiders}</div>
                      <div className="text-xs text-slate-600 uppercase tracking-wide">Longshot %</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="max-w-4xl mx-auto px-4 text-center mt-16">
        <div className="bg-gradient-to-br from-blue-50 to-purple-50 border border-blue-200 rounded-2xl p-8 shadow-md relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 to-purple-500"></div>
          <h3 className="text-2xl font-bold mb-4 text-slate-900">Want Track-Specific Analysis?</h3>
          <p className="text-slate-600 leading-relaxed mb-6 max-w-2xl mx-auto">
            Ask me about specific tracks, upcoming race conditions, or how to handicap races at your favorite venue. 
            I love sharing insights about what makes each track unique!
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