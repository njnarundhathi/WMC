const stats = [
  { value: '300+', label: 'Makers' },
  { value: '20+', label: 'Speakers' },
  { value: '3', label: 'Program Tracks' },
]

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <div>
            <div className="inline-flex items-center gap-2 mb-4">
              <div className="h-px w-6 bg-wmc-gold/60" />
              <span className="text-wmc-gold/70 text-xs tracking-[0.3em] uppercase font-sans">About WMC 2026</span>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Celebrating Kerala's
              <br />
              <span className="text-gradient-gold">300+ Women Makers</span>
            </h2>
            <div className="space-y-4 text-white/65 font-sans text-base leading-relaxed">
              <p>
                Women Makers Celebration 2026 is a day dedicated to the 300+ makers who built,
                shipped, and showed up — through sleepless nights, impossible deadlines, and
                relentless ambition.
              </p>
              <p>
                Held at Kerala Startup Mission (KSUM) in Kalamassery, Kochi, WMC 2026 brings
                together innovators, mentors, industry leaders, and changemakers for a full day
                of main stage sessions, parallel breakouts, and an open unconference.
              </p>
              <p>
                This is their moment. This is the movement.
              </p>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 md:gap-6">
            {stats.map((stat) => (
              <div
                key={stat.value}
                className="gold-border gold-glow rounded-2xl p-6 md:p-8 flex flex-col items-center justify-center text-center bg-white/[0.03]"
              >
                <div className="font-serif text-4xl md:text-5xl font-bold text-gradient-gold mb-2">
                  {stat.value}
                </div>
                <div className="text-white/50 text-xs md:text-sm uppercase tracking-widest font-sans">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom accent */}
        <div className="mt-16 flex items-center justify-center gap-3">
          <div className="h-px flex-1 max-w-[120px] bg-gradient-to-r from-transparent to-wmc-gold/30" />
          <span className="text-wmc-gold/40 text-xs tracking-[0.4em] uppercase font-sans">
            Tink Her Hack 4.0
          </span>
          <div className="h-px flex-1 max-w-[120px] bg-gradient-to-l from-transparent to-wmc-gold/30" />
        </div>
      </div>
    </section>
  )
}
