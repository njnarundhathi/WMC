import Reveal from './ui/Reveal'

export default function Story() {
  return (
    <section className="bg-brown section-pad relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-orange/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full bg-orange/5 blur-2xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Big visual */}
          <Reveal>
            <div className="relative">
              <div className="font-serif font-black text-[clamp(120px,20vw,200px)] leading-none text-stroke-orange text-transparent select-none">
                4.0
              </div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                <div className="font-sans font-bold text-cream/40 text-xs tracking-[0.4em] uppercase mb-1">Edition</div>
                <div className="font-serif font-bold text-orange text-2xl">Tink Her Hack</div>
              </div>

              {/* Floating stats */}
              <div className="absolute -bottom-4 right-0 bg-orange rounded-3xl px-6 py-4 text-white">
                <div className="font-serif font-black text-3xl">67</div>
                <div className="font-sans text-xs font-bold uppercase tracking-wide opacity-80">Venues</div>
              </div>
              <div className="absolute top-4 right-0 bg-cream/10 rounded-3xl px-6 py-4 text-cream border border-cream/10">
                <div className="font-serif font-black text-3xl">3,744</div>
                <div className="font-sans text-xs font-bold uppercase tracking-wide opacity-60">Applied</div>
              </div>
            </div>
          </Reveal>

          {/* Right: Copy */}
          <Reveal delay={0.15}>
            <div className="section-label text-orange">
              <span className="w-5 h-px bg-orange inline-block" />
              <span>The Story</span>
            </div>

            <h2 className="font-serif font-black text-4xl md:text-5xl text-cream leading-tight mb-6">
              Tink Her Hack wasn't just a hackathon.
              <br />
              <span className="text-orange">It was a movement.</span>
            </h2>

            <div className="space-y-4 font-sans text-cream/65 text-base leading-relaxed">
              <p>
                Tink Her Hack 4.0 is the flagship initiative of TinkerHub Women in Tech —
                the world's largest women-only offline hackathon, run entirely by and for
                the women who are building Kerala's next chapter in tech.
              </p>
              <p>
                Across 67 venues and every district of Kerala, 3,744 women applied, 2,838
                checked in, and 1,393 projects were built. The majority were first-time
                hackathon attendees. That number matters.
              </p>
              <p>
                WMC 2026 is where that entire journey finds its closing arc. The builders
                are recognized. The mentors are thanked. The educators who said yes are
                celebrated.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {[
                { n: '2,838', l: 'Checked In' },
                { n: '1,341', l: 'First-Timers' },
                { n: '88.67%', l: 'Project Rate' },
              ].map(({ n, l }) => (
                <div key={l} className="bg-cream/10 border border-cream/10 rounded-2xl px-5 py-3 text-center">
                  <div className="font-serif font-black text-2xl text-orange">{n}</div>
                  <div className="font-sans text-xs text-cream/50 uppercase tracking-wide mt-0.5">{l}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
