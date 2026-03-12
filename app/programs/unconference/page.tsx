import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Unconference — WMC 2026',
  description: 'Open-format, participant-led sessions at Women Makers Celebration 2026.',
}

const howItWorks = [
  { step: '01', title: 'Propose a Session', description: 'Anyone can suggest a topic at the start of the unconference. Write it on a card and pitch it in 30 seconds.' },
  { step: '02', title: 'Vote with Your Feet', description: 'Topics get voted on and scheduled into time slots. The most energising ideas fill the rooms.' },
  { step: '03', title: 'Show Up & Contribute', description: 'Sessions are conversations, not presentations. Everyone participates — no passive audience.' },
  { step: '04', title: 'The Law of Two Feet', description: 'If you\'re not learning or contributing, move to a session where you can. Your energy matters.' },
]

const topicIdeas = [
  'Finding co-founders as a woman in tech',
  'Burnout & resilience for makers',
  'Building in regional languages',
  'Open source: getting started',
  'Navigating investor conversations',
  'Design thinking for non-designers',
  'Parenting + building: real talk',
  'Kerala\'s next unicorn — what will it be?',
]

export default function UnconferencePage() {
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
        <div className="absolute inset-0 bg-gradient-to-br from-pink-900/10 to-transparent pointer-events-none" />
        <div className="max-w-4xl mx-auto relative">
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="text-pink-300 text-xs tracking-[0.3em] uppercase font-sans bg-pink-900/30 px-3 py-1 rounded-full">
              Open Format
            </span>
          </div>
          <h1 className="font-serif text-5xl md:text-7xl font-bold text-white mb-4">
            Unconference
          </h1>
          <p className="text-white/60 font-sans text-lg md:text-xl mb-8 max-w-2xl">
            No agenda. No slides. No passive audience. Just 300+ makers in a room, figuring things out together.
          </p>
          <div className="flex flex-wrap gap-6 text-sm font-sans text-white/50">
            <span className="flex items-center gap-2"><span className="text-wmc-gold">📅</span> 14 March 2026</span>
            <span className="flex items-center gap-2"><span className="text-wmc-gold">🕓</span> 3:30 PM – 4:30 PM</span>
            <span className="flex items-center gap-2"><span className="text-wmc-gold">🔓</span> Open to all attendees</span>
          </div>
        </div>
      </div>

      {/* How it works */}
      <div className="px-6 pb-20">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-serif text-3xl font-bold text-white mb-10">How it Works</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {howItWorks.map((item) => (
              <div key={item.step} className="flex gap-5 p-6 rounded-2xl bg-white/[0.03] border border-white/10">
                <div className="font-serif text-3xl font-bold text-pink-900/60 leading-none shrink-0">{item.step}</div>
                <div>
                  <h3 className="font-sans font-semibold text-white mb-2">{item.title}</h3>
                  <p className="text-white/50 font-sans text-sm leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Starter topics */}
      <div className="px-6 pb-32">
        <div className="max-w-4xl mx-auto">
          <div className="p-8 rounded-2xl border border-pink-700/30 bg-pink-900/5">
            <h2 className="font-serif text-2xl font-bold text-white mb-2">Starter Topics</h2>
            <p className="text-white/40 font-sans text-sm mb-6">
              These are just sparks. The real agenda is set by you on the day.
            </p>
            <div className="flex flex-wrap gap-3">
              {topicIdeas.map((topic) => (
                <span
                  key={topic}
                  className="text-sm font-sans text-white/70 bg-white/[0.06] border border-white/10 px-4 py-2 rounded-full hover:border-pink-500/50 hover:text-white transition-colors"
                >
                  {topic}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
