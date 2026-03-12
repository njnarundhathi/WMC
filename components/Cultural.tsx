'use client'

import { motion } from 'framer-motion'
import Reveal from './ui/Reveal'

export default function Cultural() {
  return (
    <section className="section-pad bg-brown relative overflow-hidden">
      {/* Abstract decorative circles — Kerala art energy, modernized */}
      <div className="absolute top-0 right-0 w-96 h-96 border-4 border-orange/10 rounded-full translate-x-1/2 -translate-y-1/4 pointer-events-none" />
      <div className="absolute top-0 right-0 w-64 h-64 border-2 border-orange/15 rounded-full translate-x-1/4 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-72 h-72 border-4 border-orange/8 rounded-full -translate-x-1/3 translate-y-1/3 pointer-events-none" />

      <div className="max-w-5xl mx-auto relative">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <Reveal>
            {/* Time badge */}
            <div className="inline-flex items-center gap-3 bg-orange/15 border border-orange/20 rounded-full px-4 py-2 mb-8">
              <span className="font-sans text-orange font-bold text-xs uppercase tracking-widest">3:10 – 3:55 PM</span>
              <span className="w-px h-3 bg-orange/30" />
              <span className="font-sans text-cream/60 text-xs">Top Makers</span>
            </div>

            {/* Decorative spinning element */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="absolute -top-4 left-40 w-12 h-12 border-2 border-orange/30 rounded-full flex items-center justify-center"
            >
              <div className="w-2 h-2 rounded-full bg-orange" />
            </motion.div>

            <h2 className="font-serif font-black text-5xl md:text-6xl text-cream leading-none mb-6">
              Ottam<br />
              <span className="text-orange">Thullal.</span>
            </h2>

            <p className="font-sans text-cream/65 text-lg leading-relaxed mb-6">
              A live performance of Ottam Thullal — the classical Kerala art form born from
              the impulse to speak truth to power through satire, rhythm, and energy.
            </p>
            <p className="font-sans text-cream/50 text-base leading-relaxed">
              Technology and tradition have always coexisted in Kerala. Between the panels
              and the panels that come after them, there is this: a reminder that culture
              is also a technology, and performance is also a form of building.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="relative">
              {/* Big decorative text */}
              <div className="font-serif font-black text-[120px] leading-none text-stroke-orange text-transparent select-none opacity-20">
                ✦
              </div>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <div className="bg-orange/10 border border-orange/20 rounded-4xl p-8">
                  <p className="font-serif font-bold text-2xl text-cream mb-2">A cultural pause.</p>
                  <p className="font-sans text-cream/50 text-sm leading-relaxed">
                    In the middle of a tech celebration,<br />
                    we make room for art.
                  </p>
                  <div className="mt-6 grid grid-cols-2 gap-3 text-center">
                    <div className="bg-brown/50 rounded-2xl p-3">
                      <div className="font-serif font-bold text-orange text-xl">45 min</div>
                      <div className="font-sans text-cream/50 text-xs">Performance</div>
                    </div>
                    <div className="bg-brown/50 rounded-2xl p-3">
                      <div className="font-serif font-bold text-orange text-xl">Live</div>
                      <div className="font-sans text-cream/50 text-xs">On Stage</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
