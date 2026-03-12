import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Parallel Sessions — WMC 2026',
  description: 'Multiple simultaneous breakout tracks at Women Makers Celebration 2026.',
}

const tracks = [
  {
    name: 'Track A — Build',
    color: 'border-wmc-violet/40 bg-wmc-violet/5',
    dot: 'bg-wmc-violet-light',
    sessions: [
      { title: 'From Hackathon to Startup: Making the Leap', facilitator: 'Speaker TBA', time: '1:00 PM' },
      { title: 'Product Thinking for First-Time Founders', facilitator: 'Speaker TBA', time: '2:00 PM' },
      { title: 'Demo Day Prep: Pitching Your Idea', facilitator: 'Speaker TBA', time: '3:00 PM' },
    ],
  },
  {
    name: 'Track B — Tech',
    color: 'border-wmc-gold/40 bg-wmc-gold/5',
    dot: 'bg-wmc-gold',
    sessions: [
      { title: 'Building with AI: Practical Workshop', facilitator: 'Speaker TBA', time: '1:00 PM' },
      { title: 'Hardware & IoT for Women Makers', facilitator: 'Speaker TBA', time: '2:00 PM' },
      { title: 'Open Source: Contributing and Leading', facilitator: 'Speaker TBA', time: '3:00 PM' },
    ],
  },
  {
    name: 'Track C — Impact',
    color: 'border-pink-700/40 bg-pink-900/5',
    dot: 'bg-pink-400',
    sessions: [
      { title: 'Social Innovation: Tech for Bharat', facilitator: 'Speaker TBA', time: '1:00 PM' },
      { title: 'Funding Your Idea: Grants, Angels & VCs', facilitator: 'Speaker TBA', time: '2:00 PM' },
      { title: 'Building Your Personal Brand in Tech', facilitator: 'Speaker TBA', time: '3:00 PM' },
    ],
  },
]

export default function ParallelPage() {
  return (
    <main className="min-h-screen bg-wmc-dark text-white">
      {/* Back nav */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-wmc-dark/90 backdrop-blur-md border-b border-wmc-gold/20">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-white/60 hover:text-wmc-gold transition-colors text-sm font-sans">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to WMC 2026
          </Link>
          <span className="font-serif text-wmc-gold font-bold">WMC 2026</span>
        </div>
      </div>

      {/* Hero */}
      <div className="pt-32 pb-20 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-wmc-gold/5 to-transparent pointer-events-none" />
        <div className="max-w-4xl mx-auto relative">
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="text-wmc-gold text-xs tracking-[0.3em] uppercase font-sans bg-wmc-gold/20 px-3 py-1 rounded-full">
              Program Track
            </span>
          </div>
          <h1 className="font-serif text-5xl md:text-7xl font-bold text-white mb-4">
            Parallel Sessions
          </h1>
          <p className="text-white/60 font-sans text-lg md:text-xl mb-8 max-w-2xl">
            Three simultaneous tracks running in the afternoon — choose your own journey through Build, Tech, and Impact.
          </p>
          <div className="flex flex-wrap gap-6 text-sm font-sans text-white/50">
            <span className="flex items-center gap-2"><span className="text-wmc-gold">📅</span> 14 March 2026</span>
            <span className="flex items-center gap-2"><span className="text-wmc-gold">🕐</span> 1:00 PM – 4:00 PM</span>
            <span className="flex items-center gap-2"><span className="text-wmc-gold">⚡</span> 3 Tracks</span>
            <span className="flex items-center gap-2"><span className="text-wmc-gold">🎯</span> 9 Sessions</span>
          </div>
        </div>
      </div>

      {/* Tracks grid */}
      <div className="px-6 pb-32">
        <div className="max-w-5xl mx-auto">
          {/* Note */}
          <div className="mb-8 p-4 rounded-xl bg-white/[0.03] border border-white/10 text-center">
            <p className="text-white/40 font-sans text-sm">
              All 3 tracks run simultaneously. Choose the sessions that matter most to you.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {tracks.map((track) => (
              <div key={track.name} className={`rounded-2xl border ${track.color} overflow-hidden`}>
                {/* Track header */}
                <div className="px-5 py-4 border-b border-white/10 flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${track.dot}`} />
                  <h2 className="font-sans text-sm font-bold text-white">{track.name}</h2>
                </div>

                {/* Sessions */}
                <div className="divide-y divide-white/5">
                  {track.sessions.map((session, i) => (
                    <div key={i} className="px-5 py-4">
                      <div className="text-wmc-gold/60 font-sans text-xs mb-1">{session.time}</div>
                      <h3 className="font-sans text-sm font-medium text-white/90 leading-snug mb-1">
                        {session.title}
                      </h3>
                      <p className="text-white/30 font-sans text-xs">{session.facilitator}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}
