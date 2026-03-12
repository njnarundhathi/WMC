'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Reveal from './ui/Reveal'
import { speakers } from '@/lib/data'

type Speaker = {
  name: string
  role: string
  sub: string
  photo: string
  initials: string
  session: string
}

const sessions = [
  { key: 'fireside', type: 'Fireside Chat', title: 'Who Gets to Build the Future', data: speakers.fireside, tagColor: 'bg-orange text-white' },
  { key: 'panel1', type: 'Panel Discussion', title: "Beyond the First Build: What's Next for Makers?", data: speakers.panel1, tagColor: 'bg-brown text-cream' },
  { key: 'panel2', type: 'Panel Discussion', title: 'Women in Kerala: The Progress We Celebrate, the Gaps We Ignore', data: speakers.panel2, tagColor: 'bg-orange/15 text-brown' },
  { key: 'mentors', type: 'Panel + Talk', title: 'New World, New Opportunities', data: speakers.mentors, tagColor: 'bg-cream-sand text-brown' },
]

const avatarColors = [
  'from-orange-light to-orange-deep',
  'from-brown-soft to-brown-mid',
  'from-orange to-orange-deep',
  'from-brown-mid to-brown',
  'from-orange-pale to-orange',
]

function SpeakerCard({ s, i }: { s: Speaker; i: number }) {
  const [err, setErr] = useState(false)
  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.02 }}
      transition={{ duration: 0.2 }}
      className="flex flex-col items-center text-center group cursor-default"
    >
      <div className="relative mb-3 w-full aspect-square rounded-3xl overflow-hidden bg-cream-sand">
        {s.photo && !err ? (
          <img
            src={s.photo}
            alt={s.name}
            className="w-full h-full object-cover"
            onError={() => setErr(true)}
          />
        ) : (
          <div className={`w-full h-full bg-gradient-to-br ${avatarColors[i % avatarColors.length]} flex items-center justify-center`}>
            <span className="font-serif font-black text-white text-3xl">{s.initials}</span>
          </div>
        )}
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-brown/80 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
          <div className="text-center p-3">
            <p className="font-sans font-bold text-cream text-sm">{s.role}</p>
            {s.sub && <p className="font-sans text-cream/60 text-xs mt-1">{s.sub}</p>}
          </div>
        </div>
      </div>
      <h4 className="font-sans font-bold text-sm text-brown leading-tight">{s.name}</h4>
      <p className="font-sans text-xs text-brown/50 mt-0.5">{s.sub || s.role}</p>
    </motion.div>
  )
}

export default function Speakers() {
  return (
    <section id="speakers" className="section-pad bg-brown">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <div className="section-label text-orange">
            <span className="w-5 h-px bg-orange inline-block" />
            <span>Speakers</span>
          </div>
          <h2 className="font-serif font-black text-5xl md:text-6xl text-cream leading-none mb-4">
            The voices of<br />
            <span className="text-orange">the movement.</span>
          </h2>
          <p className="font-sans text-cream/50 text-lg max-w-xl mb-16">
            20+ speakers across main stage panels, mentor sessions, and the impact summit.
          </p>
        </Reveal>

        <div className="space-y-16">
          {sessions.map((session, si) => (
            <Reveal key={session.key} delay={si * 0.05}>
              <div>
                <div className="mb-6">
                  <div className="flex items-center gap-3 mb-3">
                    <span className={`tag ${session.tagColor}`}>{session.type}</span>
                    <div className="h-px flex-1 bg-cream/10" />
                  </div>
                  <h3 className="font-serif font-bold text-xl md:text-2xl text-cream leading-snug">
                    {session.title}
                  </h3>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                  {session.data.map((s, i) => (
                    <SpeakerCard key={s.name} s={s} i={i + si * 3} />
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
