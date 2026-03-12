export default function Venue() {
  return (
    <section id="venue" className="py-24 md:py-32 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="h-px w-6 bg-wmc-gold/60" />
            <span className="text-wmc-gold/70 text-xs tracking-[0.3em] uppercase font-sans">Venue</span>
            <div className="h-px w-6 bg-wmc-gold/60" />
          </div>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-4">
            Find Us Here
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-10 items-start">
          {/* Venue info */}
          <div className="space-y-6">
            <div className="gold-border rounded-2xl p-8 bg-white/[0.03]">
              <div className="flex items-start gap-4 mb-6">
                <div className="text-3xl">🏛️</div>
                <div>
                  <h3 className="font-serif text-2xl font-bold text-white mb-1">
                    Kerala Startup Mission
                  </h3>
                  <p className="text-wmc-gold text-sm font-sans">KSUM</p>
                </div>
              </div>

              <div className="space-y-3 text-white/60 font-sans text-sm">
                <div className="flex items-start gap-3">
                  <span className="text-wmc-gold mt-0.5">📍</span>
                  <p>
                    Kalamassery, Kochi<br />
                    Kerala, India
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-wmc-gold">📅</span>
                  <p>Saturday, 14 March 2026</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-wmc-gold">🕙</span>
                  <p>10:00 AM – 5:30 PM IST</p>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-white/10">
                <p className="text-white/40 text-xs font-sans leading-relaxed">
                  Kerala Startup Mission (KSUM) is the nodal agency of the Government of Kerala
                  for entrepreneurship development and incubation activities in the state.
                </p>
              </div>
            </div>

            {/* Transport hint */}
            <div className="rounded-xl p-5 bg-wmc-violet/10 border border-wmc-violet/20">
              <p className="text-wmc-violet-light text-xs font-sans tracking-wide font-medium mb-1 uppercase">Getting There</p>
              <p className="text-white/50 font-sans text-sm">
                KSUM Kalamassery is easily accessible from Cochin International Airport (COK)
                and Ernakulam railway stations. Metro connectivity available nearby.
              </p>
            </div>
          </div>

          {/* Map */}
          <div className="rounded-2xl overflow-hidden gold-border h-80 md:h-full min-h-[320px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3928.741!2d76.3317!3d10.0512!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b080d3ac0e8a401%3A0x7a09e4b3a4d00!2sKerala%20Startup%20Mission!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '320px' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Kerala Startup Mission, Kalamassery, Kochi"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
