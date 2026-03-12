import Reveal from './ui/Reveal'

const recognitions = [
  {
    title: 'Top Venue by Participation',
    desc: 'The college that brought the most makers to Tink Her Hack 4.0.',
    tag: 'Highest Check-ins',
    bg: 'bg-orange',
    text: 'text-white',
  },
  {
    title: 'Top Venue by Project Submission',
    desc: 'The institution where makers shipped the most projects relative to attendance.',
    tag: 'Most Projects',
    bg: 'bg-brown',
    text: 'text-cream',
  },
  {
    title: 'Memento for All Venues',
    desc: 'Every venue point of contact receives a memento — because every yes mattered.',
    tag: '67 Venues',
    bg: 'bg-cream-sand',
    text: 'text-brown',
  },
]

export default function Recognition() {
  return (
    <section className="section-pad bg-cream">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <div className="section-label text-orange">
            <span className="w-5 h-px bg-orange inline-block" />
            <span>Recognition</span>
          </div>
          <h2 className="font-serif font-black text-5xl md:text-6xl text-brown leading-none mb-4">
            Every venue.<br />
            <span className="text-orange">Recognized.</span>
          </h2>
          <p className="font-sans text-brown/60 text-lg max-w-xl mb-12">
            The 67 institutions that hosted Tink Her Hack 4.0 are the backbone of this movement.
            WMC 2026 makes sure they know it.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-5">
          {recognitions.map((r, i) => (
            <Reveal key={r.title} delay={i * 0.1}>
              <div className={`card-thick card-hover ${r.bg} ${r.text} border-transparent h-full`}>
                <div className="flex items-start justify-between mb-6">
                  <span className={`tag text-xs ${r.bg === 'bg-orange' ? 'bg-white/20 text-white' : r.bg === 'bg-brown' ? 'bg-white/10 text-cream' : 'bg-brown/10 text-brown'}`}>
                    {r.tag}
                  </span>
                </div>
                <h3 className="font-serif font-bold text-xl mb-3">{r.title}</h3>
                <p className="font-sans text-sm leading-relaxed opacity-75">{r.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <div className="mt-8 bg-brown/5 border-2 border-brown/10 rounded-4xl p-8 flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
            <div className="flex-1">
              <h3 className="font-serif font-bold text-xl text-brown mb-1">Presented during the Impact Summit</h3>
              <p className="font-sans text-brown/60 text-sm">
                Recognition ceremonies take place in the closing session of Impact Summit, with representatives from KSUM and the broader ecosystem in attendance.
              </p>
            </div>
            <div className="bg-brown text-cream font-sans font-bold text-sm px-6 py-3 rounded-full whitespace-nowrap">
              April 14, 2026
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
