'use client'

const pressClips = [
  {
    outlet: 'YourStory',
    outletColor: 'text-orange-400',
    headline: 'Tink Her Hack: How Kerala is building the world\'s largest women-only offline hackathon',
    date: 'Coming Soon',
    url: '#',
    placeholder: true,
  },
  {
    outlet: 'The Hindu',
    outletColor: 'text-red-400',
    headline: 'Kerala Startup Mission backs all-women hackathon to nurture next-gen women builders',
    date: 'Coming Soon',
    url: '#',
    placeholder: true,
  },
  {
    outlet: 'Mathrubhumi',
    outletColor: 'text-green-400',
    headline: 'Tink Her Hack 4.0: 300 makers, one mission — put Kerala women on the global tech map',
    date: 'Coming Soon',
    url: '#',
    placeholder: true,
  },
  {
    outlet: 'Startup India',
    outletColor: 'text-blue-400',
    headline: 'Tink Her Hack sets the benchmark for inclusive innovation in India\'s startup ecosystem',
    date: 'Coming Soon',
    url: '#',
    placeholder: true,
  },
]

export default function TinkHerHack() {
  return (
    <section id="tink-her-hack" className="py-24 md:py-32 px-6 relative overflow-hidden">
      {/* Background texture */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `repeating-linear-gradient(
            0deg,
            transparent,
            transparent 24px,
            rgba(201,168,76,0.5) 24px,
            rgba(201,168,76,0.5) 25px
          )`,
        }}
      />

      <div className="max-w-6xl mx-auto relative">
        {/* Header */}
        <div className="grid md:grid-cols-2 gap-12 items-start mb-20">
          <div>
            <div className="inline-flex items-center gap-2 mb-4">
              <div className="h-px w-6 bg-wmc-gold/60" />
              <span className="text-wmc-gold/70 text-xs tracking-[0.3em] uppercase font-sans">The Origin</span>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              About<br />
              <span className="text-gradient-gold">Tink Her Hack</span>
            </h2>
            <div className="space-y-4 text-white/65 font-sans text-base leading-relaxed">
              <p>
                Tink Her Hack is the world's largest women-only offline hackathon — born in Kerala
                and built to prove that women are not just participants in tech, they are makers,
                builders, and leaders.
              </p>
              <p>
                Now in its fourth edition, Tink Her Hack 4.0 brought together 300+ makers across
                Kerala for an intense 24-hour building sprint. Teams tackled real-world problems
                across domains from healthtech and fintech to AI and sustainability.
              </p>
              <p>
                WMC 2026 is where their journey is celebrated.
              </p>
            </div>
          </div>

          {/* Stats column */}
          <div className="space-y-4">
            {[
              { label: 'Edition', value: '4th', sub: 'Tink Her Hack' },
              { label: 'Makers', value: '300+', sub: 'Women builders' },
              { label: 'Format', value: '24hrs', sub: 'Offline hackathon' },
              { label: 'Reach', value: '#1', sub: 'Largest women-only offline hackathon' },
            ].map((s) => (
              <div key={s.label} className="flex items-center gap-5 p-4 rounded-xl bg-white/[0.03] border border-white/10">
                <div className="text-right min-w-[64px]">
                  <div className="font-serif text-2xl font-bold text-gradient-gold">{s.value}</div>
                </div>
                <div className="h-8 w-px bg-wmc-gold/20" />
                <div>
                  <div className="text-white text-sm font-sans font-medium">{s.label}</div>
                  <div className="text-white/40 text-xs font-sans">{s.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Press Clippings */}
        <div>
          <div className="flex items-center gap-4 mb-8">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent to-wmc-gold/20" />
            <span className="text-white/40 text-xs tracking-[0.3em] uppercase font-sans shrink-0">In the Press</span>
            <div className="h-px flex-1 bg-gradient-to-l from-transparent to-wmc-gold/20" />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {pressClips.map((clip, i) => (
              <a
                key={i}
                href={clip.url}
                className={`group relative rounded-xl p-5 bg-white/[0.04] border border-white/10 hover:border-wmc-gold/30 transition-all duration-300 hover:bg-white/[0.07] ${
                  clip.placeholder ? 'cursor-default' : 'cursor-pointer'
                }`}
                style={{
                  transform: `rotate(${(i % 2 === 0 ? 1 : -1) * 0.4}deg)`,
                }}
                onClick={clip.placeholder ? (e) => e.preventDefault() : undefined}
              >
                {/* Outlet */}
                <div className={`text-xs font-sans font-bold tracking-widest uppercase mb-3 ${clip.outletColor}`}>
                  {clip.outlet}
                </div>

                {/* Decorative line */}
                <div className="h-px bg-white/10 mb-3" />

                {/* Headline */}
                <p className="font-serif text-sm text-white/80 leading-snug mb-4 group-hover:text-white transition-colors">
                  {clip.headline}
                </p>

                {/* Date / placeholder badge */}
                <div className="flex items-center justify-between">
                  <span className="text-white/30 text-xs font-sans">{clip.date}</span>
                  {clip.placeholder && (
                    <span className="text-xs bg-wmc-gold/10 text-wmc-gold/60 px-2 py-0.5 rounded-full font-sans">
                      Coming soon
                    </span>
                  )}
                </div>
              </a>
            ))}
          </div>

          <p className="text-center text-white/25 text-xs font-sans mt-6">
            Press coverage will be linked as articles are published
          </p>
        </div>
      </div>
    </section>
  )
}
