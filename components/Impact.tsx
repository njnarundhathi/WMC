import Counter from './ui/Counter'
import Reveal from './ui/Reveal'
import { stats, funnel } from '@/lib/data'

const bigStats = [
  { label: 'Venues Across Kerala', value: 67, suffix: '', size: 'xl', bg: 'bg-orange', text: 'text-white' },
  { label: 'Women Checked In', value: 2838, suffix: '', size: 'xl', bg: 'bg-brown', text: 'text-cream' },
  { label: 'Projects Built', value: 1393, suffix: '', size: 'lg', bg: 'bg-cream-warm', text: 'text-brown' },
  { label: 'Total Applied', value: 3744, suffix: '', size: 'lg', bg: 'bg-cream-warm', text: 'text-brown' },
  { label: 'First-Time Attendees', value: 1341, suffix: '', size: 'lg', bg: 'bg-orange/15', text: 'text-brown' },
  { label: 'Project Submissions', value: 2570, suffix: '', size: 'lg', bg: 'bg-brown/10', text: 'text-brown' },
  { label: 'Check-in Rate', value: 87.86, suffix: '%', size: 'md', bg: 'bg-brown', text: 'text-cream', decimal: true },
  { label: 'Total Seats', value: 4545, suffix: '', size: 'md', bg: 'bg-cream-sand', text: 'text-brown' },
]

const projectTypes = [
  { label: 'Software Projects', pct: 95.84, color: 'bg-orange' },
  { label: 'Hardware Projects', pct: 4.16, color: 'bg-brown' },
]

export default function Impact() {
  return (
    <section id="impact" className="section-pad bg-cream">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <div className="section-label text-orange">
            <span className="w-5 h-px bg-orange inline-block" />
            <span>Impact by the Numbers</span>
          </div>
          <h2 className="font-serif font-black text-5xl md:text-6xl lg:text-7xl text-brown leading-none mb-16">
            The numbers<br />
            <span className="text-stroke-brown">speak.</span>
          </h2>
        </Reveal>

        {/* Big stats bento grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-auto gap-4 mb-12">
          {/* 2 xl cards */}
          {bigStats.slice(0, 2).map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className="md:col-span-2">
              <div className={`${s.bg} ${s.text} rounded-4xl p-8 md:p-10 card-hover h-full`}>
                <div className={`font-serif font-black text-6xl md:text-7xl lg:text-8xl leading-none mb-3`}>
                  <Counter to={s.value} suffix={s.suffix} decimal={!!s.decimal} />
                </div>
                <div className="font-sans text-sm font-semibold uppercase tracking-widest opacity-70">{s.label}</div>
              </div>
            </Reveal>
          ))}

          {/* 4 medium cards */}
          {bigStats.slice(2, 6).map((s, i) => (
            <Reveal key={s.label} delay={0.15 + i * 0.07}>
              <div className={`${s.bg} ${s.text} rounded-4xl p-6 card-hover`}>
                <div className="font-serif font-black text-4xl md:text-5xl leading-none mb-2">
                  <Counter to={s.value} suffix={s.suffix} decimal={!!s.decimal} />
                </div>
                <div className="font-sans text-xs font-semibold uppercase tracking-widest opacity-60">{s.label}</div>
              </div>
            </Reveal>
          ))}

          {/* 2 small cards */}
          {bigStats.slice(6, 8).map((s, i) => (
            <Reveal key={s.label} delay={0.3 + i * 0.07} className="md:col-span-2">
              <div className={`${s.bg} ${s.text} rounded-4xl p-6 md:p-8 card-hover flex items-center gap-6`}>
                <div className="font-serif font-black text-4xl md:text-5xl leading-none">
                  <Counter to={s.value} suffix={s.suffix} decimal={!!s.decimal} />
                </div>
                <div className="font-sans text-sm font-semibold uppercase tracking-widest opacity-60">{s.label}</div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Funnel */}
        <Reveal delay={0.2}>
          <div className="bg-brown rounded-4xl p-8 md:p-10">
            <p className="font-sans text-cream/50 text-xs font-bold uppercase tracking-widest mb-8">Participation Funnel</p>
            <div className="grid md:grid-cols-3 gap-8">
              {funnel.map((f, i) => (
                <div key={f.label}>
                  <div className="flex items-end justify-between mb-2">
                    <span className="font-serif font-black text-3xl text-cream">
                      <Counter to={f.value} />
                    </span>
                    <span className="font-sans text-xs text-cream/40 font-bold">{f.pct}%</span>
                  </div>
                  <div className="w-full h-2 bg-cream/10 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-orange rounded-full"
                      style={{ width: `${f.pct}%`, transition: 'width 1.5s ease' }}
                    />
                  </div>
                  <p className="font-sans text-cream/60 text-sm mt-2">{f.label}</p>
                  {i < funnel.length - 1 && (
                    <div className="hidden md:block text-orange text-2xl mt-3 text-right">→</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Project types */}
        <Reveal delay={0.1}>
          <div className="mt-5 grid md:grid-cols-2 gap-4">
            {projectTypes.map((pt) => (
              <div key={pt.label} className="bg-cream-warm rounded-4xl p-6 flex items-center gap-5">
                <div className="relative w-16 h-16 shrink-0">
                  <svg viewBox="0 0 36 36" className="w-16 h-16 -rotate-90">
                    <circle cx="18" cy="18" r="15.915" fill="none" stroke="#E5D5B5" strokeWidth="4" />
                    <circle cx="18" cy="18" r="15.915" fill="none"
                      stroke={pt.label.includes('Software') ? '#FF5B00' : '#1A0A00'}
                      strokeWidth="4"
                      strokeDasharray={`${pt.pct} ${100 - pt.pct}`}
                      strokeLinecap="round" />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-serif font-black text-xs text-brown">{pt.pct}%</span>
                  </div>
                </div>
                <div>
                  <div className="font-serif font-black text-2xl text-brown">{pt.pct}%</div>
                  <div className="font-sans text-sm text-brown/60 font-medium">{pt.label}</div>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
