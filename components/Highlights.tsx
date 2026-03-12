const highlights = [
  {
    icon: '🎙️',
    title: 'Curated Sessions',
    description:
      'Thought-provoking panel discussions and talks with eminent tech leaders, entrepreneurs, and innovators shaping the future of technology.',
    accent: 'from-wmc-violet/20 to-wmc-violet/5',
    border: 'border-wmc-violet/30',
  },
  {
    icon: '🤝',
    title: 'Mentor Meet',
    description:
      'A dedicated gathering of gratitude and connection for Tink Her Hack mentors — the backbone of the hackathon ecosystem who made it all possible.',
    accent: 'from-wmc-gold/20 to-wmc-gold/5',
    border: 'border-wmc-gold/30',
  },
  {
    icon: '🏆',
    title: 'Impact Meet',
    description:
      'Venue host recognition and memento distribution ceremony, honoured by Anoop Ambika (CEO, KSUM) and Balagopal Chandrasekhar (Chairman, KSIDC).',
    accent: 'from-wmc-violet-light/20 to-wmc-violet-light/5',
    border: 'border-wmc-violet-light/30',
  },
]

export default function Highlights() {
  return (
    <section id="highlights" className="py-24 md:py-32 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="h-px w-6 bg-wmc-gold/60" />
            <span className="text-wmc-gold/70 text-xs tracking-[0.3em] uppercase font-sans">Key Highlights</span>
            <div className="h-px w-6 bg-wmc-gold/60" />
          </div>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-white">
            What to Expect
          </h2>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {highlights.map((item) => (
            <div
              key={item.title}
              className={`relative rounded-2xl p-8 border ${item.border} bg-gradient-to-br ${item.accent} hover:scale-[1.02] transition-transform duration-300 group`}
            >
              {/* Glow */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/[0.02]" />

              <div className="text-4xl mb-5">{item.icon}</div>
              <h3 className="font-serif text-2xl font-bold text-white mb-3">{item.title}</h3>
              <p className="text-white/60 font-sans text-sm leading-relaxed">{item.description}</p>

              {/* Bottom accent line */}
              <div className={`absolute bottom-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-current to-transparent opacity-20`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
