import Reveal from './ui/Reveal'

const programs = [
  {
    num: '01',
    name: 'Women Makers Celebration',
    who: 'Top 300 participants of Tink Her Hack 4.0',
    desc: 'The 300 makers who showed up, stayed up, and shipped something real. This is their day — a curated experience of panels, conversations, and recognition built for the builders.',
    tag: 'For Makers',
    bg: 'bg-orange',
    text: 'text-white',
    tagBg: 'bg-white/20 text-white',
    numColor: 'text-white/20',
  },
  {
    num: '02',
    name: 'Mentor Meet',
    who: 'Mentors who guided teams across Kerala',
    desc: 'The people who stayed back after hours, answered the hard questions, and believed in teams no one else did yet. This is a gathering of gratitude and what comes next.',
    tag: 'For Mentors',
    bg: 'bg-brown',
    text: 'text-cream',
    tagBg: 'bg-cream/10 text-cream/80',
    numColor: 'text-cream/10',
  },
  {
    num: '03',
    name: 'Impact Summit',
    who: 'Venue POCs, principals, and faculty from colleges across Kerala',
    desc: 'Tink Her Hack happened because 67 institutions opened their doors. Impact Summit is for the educators and administrators who made the physical infrastructure of this movement possible.',
    tag: 'For Educators',
    bg: 'bg-cream-warm',
    text: 'text-brown',
    tagBg: 'bg-brown/10 text-brown',
    numColor: 'text-brown/10',
  },
]

export default function Programs() {
  return (
    <section id="about" className="section-pad bg-cream">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <div className="section-label text-orange">
            <span className="w-5 h-px bg-orange inline-block" />
            <span>What is WMC</span>
          </div>
          <h2 className="font-serif font-black text-5xl md:text-6xl lg:text-7xl text-brown leading-none mb-4">
            Three programs.<br />
            <span className="text-stroke-brown">One celebration.</span>
          </h2>
          <p className="font-sans text-lg text-brown/60 max-w-xl mb-16">
            WMC 2026 is the closing arc of Tink Her Hack 4.0 — structured around the three groups who made it happen.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-5">
          {programs.map((p, i) => (
            <Reveal key={p.num} delay={i * 0.1}>
              <div className={`card-hover card-thick ${p.bg} ${p.text} border-transparent h-full flex flex-col`}>
                <div className="flex items-start justify-between mb-6">
                  <span className={`font-serif font-black text-6xl leading-none ${p.numColor}`}>{p.num}</span>
                  <span className={`tag ${p.tagBg}`}>{p.tag}</span>
                </div>
                <h3 className="font-serif font-bold text-2xl mb-2">{p.name}</h3>
                <p className="font-sans text-sm font-semibold mb-4 opacity-60 uppercase tracking-wide">{p.who}</p>
                <p className="font-sans text-sm leading-relaxed opacity-80 flex-1">{p.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
