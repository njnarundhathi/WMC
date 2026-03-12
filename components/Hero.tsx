'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const EVENT_DATE = new Date('2026-03-14T04:30:00Z') // 10:00 AM IST

function pad(n: number) { return String(n).padStart(2, '0') }

function useCountdown() {
  const [t, setT] = useState({ d: 0, h: 0, m: 0, s: 0 })
  useEffect(() => {
    const tick = () => {
      const diff = EVENT_DATE.getTime() - Date.now()
      if (diff <= 0) { setT({ d: 0, h: 0, m: 0, s: 0 }); return }
      setT({
        d: Math.floor(diff / 86400000),
        h: Math.floor((diff / 3600000) % 24),
        m: Math.floor((diff / 60000) % 60),
        s: Math.floor((diff / 1000) % 60),
      })
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])
  return t
}

export default function Hero() {
  const { d, h, m, s } = useCountdown()

  return (
    <section className="relative min-h-screen bg-cream dot-pattern-cream overflow-hidden flex flex-col">
      {/* Floating blobs */}
      <div className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full bg-orange/15 animate-blob-float blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 -left-40 w-[400px] h-[400px] rounded-full bg-orange/10 animate-blob-float blur-2xl pointer-events-none" style={{ animationDelay: '3s' }} />

      {/* Background oversized text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <span className="font-serif font-black text-[22vw] text-brown/[0.03] leading-none whitespace-nowrap">
          WMC
        </span>
      </div>

      {/* Content */}
      <div className="relative z-10 flex-1 flex flex-col justify-center pt-28 pb-16 px-6 md:px-16 max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: headline */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-6"
            >
              <span className="tag bg-orange text-white">TinkerHub × IWD 2026</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-serif font-black leading-[0.9] mb-6"
            >
              <span className="block text-[clamp(52px,8vw,100px)] text-brown">Women</span>
              <span className="block text-[clamp(52px,8vw,100px)] text-stroke-brown">Makers</span>
              <span className="block text-[clamp(52px,8vw,100px)] text-orange">Celebration</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="font-sans text-lg md:text-xl text-brown/70 max-w-md mb-8 leading-relaxed"
            >
              The closing celebration of Tink Her Hack 4.0 — where builders,
              mentors, and educators come together for the finale.
            </motion.p>

            {/* Event pills */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="flex flex-wrap gap-3 mb-8"
            >
              {[
                'March 14, 2026',
                'KSUM, Kochi',
                "Int'l Women's Day",
              ].map(text => (
                <div key={text} className="flex items-center bg-cream-warm border border-brown/15 rounded-full px-4 py-2 font-sans text-sm font-medium text-brown">
                  {text}
                </div>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.45 }}
              className="flex flex-wrap gap-3"
            >
              <a href="#schedule"
                className="bg-orange text-white font-sans font-bold px-7 py-3.5 rounded-full hover:bg-orange-deep transition-colors duration-200 text-sm">
                View Program ↓
              </a>
              <a href="#about"
                className="bg-transparent text-brown border-2 border-brown font-sans font-bold px-7 py-3.5 rounded-full hover:bg-brown hover:text-cream transition-all duration-200 text-sm">
                What is WMC?
              </a>
            </motion.div>
          </div>

          {/* Right: countdown card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="relative"
          >
            {/* Orange decorative circle */}
            <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full bg-orange/20 blob animate-blob-float" />

            <div className="relative bg-brown rounded-4xl p-8 md:p-10">
              {/* Tink Her Hack badge */}
              <div className="mb-6">
                <span className="tag bg-orange/20 text-orange">Tink Her Hack 4.0 Finale</span>
              </div>

              <p className="font-sans text-cream/50 text-xs tracking-widest uppercase mb-5">Event begins in</p>

              <div className="grid grid-cols-4 gap-2 mb-8">
                {[
                  { v: pad(d), l: 'Days' },
                  { v: pad(h), l: 'Hrs' },
                  { v: pad(m), l: 'Min' },
                  { v: pad(s), l: 'Sec' },
                ].map(({ v, l }) => (
                  <div key={l} className="text-center">
                    <div className="font-serif font-black text-4xl md:text-5xl text-orange leading-none tabular-nums">
                      {v}
                    </div>
                    <div className="font-sans text-xs text-cream/40 uppercase tracking-widest mt-1">{l}</div>
                  </div>
                ))}
              </div>

              {/* Event date */}
              <div className="pt-6 border-t border-cream/10">
                <div className="font-sans text-cream/50 text-xs tracking-widest uppercase">April 14, 2026 · KSUM, Kochi</div>
              </div>
            </div>

            {/* Floating sticker */}
            <motion.div
              animate={{ rotate: [0, 5, -5, 0], y: [0, -6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-4 -left-4 bg-orange text-white font-sans font-black text-xs px-4 py-2 rounded-full shadow-lg"
            >
              300+ Makers ✦
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="relative z-10 pb-8 flex justify-center">
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="flex flex-col items-center gap-1.5 text-brown/30"
        >
          <span className="font-sans text-xs tracking-widest uppercase">Scroll</span>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </motion.div>
      </div>
    </section>
  )
}
