export default function Footer() {
  return (
    <footer className="bg-brown relative overflow-hidden">
      {/* Top border */}
      <div className="h-1 bg-gradient-to-r from-orange via-orange-light to-orange" />

      {/* Decorative */}
      <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full border-4 border-orange/10 translate-x-1/3 translate-y-1/3 pointer-events-none" />

      <div className="section-pad max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 mb-16">
          {/* Brand */}
          <div>
            <div className="flex items-baseline gap-1.5 mb-4">
              <span className="font-serif text-4xl font-black text-orange">WMC</span>
              <span className="font-sans text-sm font-bold text-cream/40 tracking-widest">'26</span>
            </div>
            <p className="font-sans text-cream/50 text-sm leading-relaxed">
              Women Makers Celebration 2026<br />
              The closing celebration of Tink Her Hack 4.0
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {['#TinkHerHack', '#WMC2026', '#WomenInTech', '#TinkerHub'].map(tag => (
                <span key={tag} className="font-sans text-xs text-orange/60 hover:text-orange transition-colors cursor-default">{tag}</span>
              ))}
            </div>
          </div>

          {/* Event info */}
          <div>
            <p className="font-sans text-cream/40 text-xs font-bold uppercase tracking-widest mb-4">Event Details</p>
            <div className="space-y-3">
              {[
                { label: 'Date', value: 'April 14, 2026' },
                { label: 'Time', value: '9:00 AM – 5:30 PM IST' },
                { label: 'Venue', value: 'KSUM, Kalamassery, Kochi' },
                { label: 'Theme', value: "International Women's Day" },
              ].map(({ label, value }) => (
                <div key={label} className="flex items-start gap-3">
                  <div>
                    <div className="font-sans text-cream/40 text-xs">{label}</div>
                    <div className="font-sans text-cream text-sm font-medium">{value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* TinkerHub info */}
          <div>
            <p className="font-sans text-cream/40 text-xs font-bold uppercase tracking-widest mb-4">By TinkerHub</p>
            <p className="font-sans text-cream/60 text-sm leading-relaxed mb-4">
              TinkerHub is a community of builders. The Women in Tech initiative runs programs
              designed to change who gets to say they're a maker.
            </p>
            <div className="space-y-2">
              {[
                { label: 'Tink Her Hack 4.0', note: 'Flagship event' },
                { label: 'Women Makers Celebration', note: 'Annual celebration' },
                { label: 'Kerala Startup Mission', note: 'Venue partner' },
              ].map(({ label, note }) => (
                <div key={label} className="flex items-center justify-between py-2 border-b border-cream/10">
                  <span className="font-sans text-cream/70 text-sm">{label}</span>
                  <span className="font-sans text-cream/30 text-xs">{note}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-cream/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-sans text-cream/30 text-xs">
            © 2026 TinkerHub · Women Makers Celebration · All rights reserved
          </p>
          <p className="font-sans text-cream/20 text-xs">
            Made for the women who build
          </p>
        </div>
      </div>
    </footer>
  )
}
