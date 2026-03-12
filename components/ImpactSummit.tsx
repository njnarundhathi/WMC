'use client'

import { useState } from 'react'
import Reveal from './ui/Reveal'
import { speakers } from '@/lib/data'

const avatarColors = ['from-orange-light to-orange-deep', 'from-brown-soft to-brown-mid', 'from-orange to-orange-deep']

export default function ImpactSummit() {
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({})

  return (
    <section className="section-pad bg-cream-warm">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <div className="section-label text-orange">
            <span className="w-5 h-px bg-orange inline-block" />
            <span>Impact Summit</span>
          </div>
          <h2 className="font-serif font-black text-5xl md:text-6xl text-brown leading-none mb-4">
            For the educators<br />
            <span className="text-orange">who said yes.</span>
          </h2>
          <p className="font-sans text-brown/65 text-lg max-w-2xl mb-12 leading-relaxed">
            Impact Summit is dedicated to the 67 venues — principals, faculty, and coordinators
            from colleges across Kerala who hosted Tink Her Hack 4.0. Without them, there is no venue.
            Without the venue, there is no hackathon. This is their moment.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-8 mb-10">
          {/* Panel card */}
          <Reveal>
            <div className="bg-brown rounded-4xl p-8 h-full">
              <span className="tag bg-orange text-white mb-4">Panel Discussion</span>
              <h3 className="font-serif font-bold text-2xl text-cream mb-3 leading-tight">
                "What's Ahead for Educators in a World Being Rebuilt by Technology?"
              </h3>
              <p className="font-sans text-cream/60 text-sm leading-relaxed mb-6">
                A forward-looking conversation for educators navigating the intersection of
                higher education, student empowerment, and the fast-moving tech ecosystem.
              </p>

              {/* Speakers */}
              <div className="space-y-3">
                <p className="font-sans text-cream/40 text-xs font-bold uppercase tracking-widest">Speakers & Moderator</p>
                {speakers.impact.map((s, i) => (
                  <div key={s.name} className="flex items-center gap-3">
                    {s.photo && !imgErrors[s.name] ? (
                      <img
                        src={s.photo}
                        alt={s.name}
                        className="w-10 h-10 rounded-full object-cover shrink-0"
                        onError={() => setImgErrors(prev => ({ ...prev, [s.name]: true }))}
                      />
                    ) : (
                      <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${avatarColors[i % 3]} flex items-center justify-center shrink-0`}>
                        <span className="font-serif font-bold text-white text-sm">{s.initials}</span>
                      </div>
                    )}
                    <div>
                      <p className="font-sans font-semibold text-cream text-sm">{s.name}</p>
                      <p className="font-sans text-cream/50 text-xs">{s.role}{s.sub ? `, ${s.sub}` : ''}</p>
                    </div>
                    {i === 0 && (
                      <span className="ml-auto tag bg-orange/20 text-orange text-[10px]">Moderator</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Stats + info */}
          <Reveal delay={0.1}>
            <div className="space-y-4 h-full flex flex-col">
              <div className="bg-orange rounded-4xl p-8 flex-1">
                <div className="font-serif font-black text-6xl text-white mb-1">67</div>
                <div className="font-sans text-white/70 text-sm font-semibold uppercase tracking-wide mb-4">Venues Across Kerala</div>
                <p className="font-sans text-white/80 text-sm leading-relaxed">
                  From Thiruvananthapuram to Kasaragod. Every district. Every kind of institution.
                  67 colleges opened their gates so women could build.
                </p>
              </div>
              <div className="bg-cream rounded-4xl p-6 border-2 border-brown/10">
                <div className="font-sans text-xs text-brown/50 font-bold uppercase tracking-widest mb-3">What happens at Impact Summit</div>
                <ul className="space-y-2">
                  {[
                    'Forward-looking panel on education + tech',
                    'Recognitions for top-performing venues',
                    'Memento presentation to all venue POCs',
                    'Conversation on future collaboration',
                  ].map(item => (
                    <li key={item} className="flex items-start gap-2 font-sans text-sm text-brown">
                      <span className="text-orange mt-0.5 shrink-0">✦</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
