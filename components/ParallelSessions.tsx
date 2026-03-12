import Reveal from './ui/Reveal'

const tracks = [
  { label: 'Build Track', desc: 'From hackathon to product — what happens after the 24 hours?' },
  { label: 'Tech Track', desc: 'AI, open source, and the tools shaping what women build next.' },
  { label: 'Impact Track', desc: 'Social innovation, funding, and building for Bharat.' },
]

export default function ParallelSessions() {
  return (
    <section className="section-pad bg-orange stripe-texture">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <Reveal>
            <div className="section-label text-white/60">
              <span className="w-5 h-px bg-white/60 inline-block" />
              <span>During Lunch</span>
            </div>
            <h2 className="font-serif font-black text-5xl md:text-6xl lg:text-7xl text-white leading-none mb-6">
              Parallel<br />
              Sessions
            </h2>
            <p className="font-sans text-white/80 text-lg max-w-md leading-relaxed">
              While the main auditorium breathes, three simultaneous tracks run across the venue.
              15+ speakers. Smaller rooms. Deeper conversations.
            </p>
            <div className="mt-8 inline-flex items-center gap-3 bg-white/20 rounded-full px-6 py-3">
              <span className="font-serif font-black text-4xl text-white">15+</span>
              <span className="font-sans text-white/80 text-sm font-medium">Additional Speakers<br />across 3 tracks</span>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="space-y-4">
              {tracks.map((t, i) => (
                <div key={t.label}
                  className="bg-white/10 hover:bg-white/20 transition-colors border border-white/20 rounded-3xl p-6 flex items-start gap-5 cursor-default">
                  <div>
                    <div className="font-sans font-bold text-white text-sm uppercase tracking-wide mb-1">{t.label}</div>
                    <p className="font-sans text-white/70 text-sm leading-relaxed">{t.desc}</p>
                  </div>
                </div>
              ))}
              <p className="font-sans text-white/50 text-xs px-2 pt-2">
                Full session details shared closer to the event. Choose your track on the day.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
