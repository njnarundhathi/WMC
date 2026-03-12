import Reveal from './ui/Reveal'
import { mainSchedule } from '@/lib/data'

const typeStyle: Record<string, string> = {
  'Fireside Chat': 'bg-orange text-white',
  'Panel Discussion': 'bg-brown text-cream',
  'Talk': 'bg-cream-sand text-brown',
  'Cultural Performance': 'bg-orange/15 text-brown',
  'Ceremony': 'bg-brown text-cream',
}

const audienceStyle: Record<string, string> = {
  'Top Makers': 'bg-orange/10 text-orange border border-orange/20',
  'Mentors': 'bg-brown/10 text-brown-mid border border-brown/20',
  'Top Makers + Mentors': 'bg-cream-sand text-brown border border-brown/10',
  'All': 'bg-brown text-cream border-0',
}

export default function Schedule() {
  return (
    <section id="schedule" className="section-pad bg-cream-warm">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <div className="section-label text-orange">
            <span className="w-5 h-px bg-orange inline-block" />
            <span>Main Auditorium</span>
          </div>
          <div className="flex flex-wrap items-end justify-between gap-4 mb-12">
            <div>
              <h2 className="font-serif font-black text-5xl md:text-6xl text-brown leading-none">
                Digital Hub<br />
                <span className="text-orange">Auditorium</span>
              </h2>
            </div>
            <div className="bg-brown rounded-2xl px-5 py-3 flex items-center gap-3">
              <div>
                <div className="font-serif font-black text-cream text-2xl">450</div>
                <div className="font-sans text-cream/50 text-xs uppercase tracking-wide">Capacity</div>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="space-y-3">
          {mainSchedule.map((s, i) => (
            <Reveal key={i} delay={i * 0.05}>
              <div className={`rounded-3xl border-2 overflow-hidden card-hover ${
                s.color === 'orange' ? 'border-orange/30 bg-orange/5' :
                s.color === 'brown' ? 'border-brown/30 bg-brown/5' :
                'border-brown/10 bg-cream'
              }`}>
                <div className="flex flex-col sm:flex-row gap-4 p-5 md:p-6">
                  {/* Time */}
                  <div className="shrink-0 sm:w-32">
                    <span className="font-sans font-bold text-sm text-brown/50 whitespace-nowrap">{s.time}</span>
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap gap-2 mb-2">
                      <span className={`tag ${typeStyle[s.type] || 'bg-cream-sand text-brown'}`}>{s.type}</span>
                      <span className={`tag ${audienceStyle[s.audience] || 'bg-cream-sand text-brown'}`}>{s.audience}</span>
                    </div>
                    <h3 className="font-serif font-bold text-lg text-brown leading-snug mb-2">{s.title}</h3>
                    {s.speakers.length > 0 && (
                      <p className="font-sans text-sm text-brown/60">
                        <span className="font-semibold">Speakers:</span> {s.speakers.join(' · ')}
                        {s.moderator && <span className="ml-2 text-brown/40">| Mod: {s.moderator}</span>}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
