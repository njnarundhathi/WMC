'use client'

import { motion } from 'framer-motion'
import Reveal from './ui/Reveal'

const moments = [
  { num: '01', title: 'Aftermovie', desc: 'A short film capturing the journey of Tink Her Hack 4.0 — from the first venue to the final submission.' },
  { num: '02', title: 'Top 3 Teams Announced', desc: "The three teams that built the most remarkable projects are unveiled and their work showcased on the big screen." },
  { num: '03', title: 'GHCI Scholarships', desc: 'Grace Hopper Celebration India scholarship announcements — opening the door to one of the world\'s biggest celebrations of women in tech.' },
  { num: '04', title: 'The Movement Continues', desc: 'A closing address looking ahead. The build does not end here.' },
]

export default function Closing() {
  return (
    <section className="section-pad bg-orange stripe-texture relative overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
        <span className="font-serif font-black text-[30vw] text-white/5 leading-none">WMC</span>
      </div>

      <div className="max-w-6xl mx-auto relative">
        <Reveal>
          <div className="section-label text-white/60">
            <span className="w-5 h-px bg-white/60 inline-block" />
            <span>Closing Ceremony · 4:00 – 5:30 PM · All Audiences</span>
          </div>
          <h2 className="font-serif font-black text-5xl md:text-6xl lg:text-8xl text-white leading-none mb-6">
            This is the
            <br />
            finale.
          </h2>
          <p className="font-sans text-white/80 text-xl max-w-2xl mb-16 leading-relaxed">
            Makers, mentors, and educators together in one room for the first and last time.
            Four and a half months of work, 67 venues, 2,838 women. This is where it closes.
          </p>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {moments.map((m, i) => (
            <Reveal key={m.title} delay={i * 0.08}>
              <motion.div
                whileHover={{ y: -4, scale: 1.02 }}
                className="bg-white/10 hover:bg-white/20 border border-white/20 rounded-4xl p-6 h-full transition-colors"
              >
                <div className="font-serif font-black text-4xl text-white/20 leading-none mb-4">{m.num}</div>
                <h3 className="font-serif font-bold text-lg text-white mb-2">{m.title}</h3>
                <p className="font-sans text-white/65 text-sm leading-relaxed">{m.desc}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>

        {/* Closing line */}
        <Reveal delay={0.2}>
          <div className="text-center">
            <div className="inline-block bg-white/10 border-2 border-white/30 rounded-4xl px-10 py-8">
              <p className="font-serif font-black text-4xl md:text-5xl text-white mb-3 leading-tight">
                "The build<br />doesn't end here."
              </p>
              <p className="font-sans text-white/60 text-sm">
                Women Makers Celebration 2026 · TinkerHub Women in Tech
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
