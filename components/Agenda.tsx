type AgendaItem =
  | { type: 'single'; time: string; title: string; description: string; style: string; dot: string }
  | { type: 'parallel'; time: string; tracks: { label: string; title: string; color: string }[] }

const agendaItems: AgendaItem[] = [
  {
    type: 'single',
    time: '10:00 AM',
    title: 'Registration & Welcome',
    description: 'Participant check-in and opening networking',
    style: 'bg-white/[0.03] border-white/10',
    dot: 'bg-white/30',
  },
  {
    type: 'single',
    time: '10:30 AM',
    title: 'Opening Ceremony — Main Stage',
    description: 'Welcome address and inaugural remarks by dignitaries',
    style: 'bg-wmc-gold/[0.07] border-wmc-gold/25',
    dot: 'bg-wmc-gold',
  },
  {
    type: 'single',
    time: '11:15 AM',
    title: 'Main Stage Session 01',
    description: 'Opening Keynote — The State of Women in Tech: Kerala & Beyond',
    style: 'bg-wmc-violet/[0.07] border-wmc-violet/25',
    dot: 'bg-wmc-violet-light',
  },
  {
    type: 'single',
    time: '12:00 PM',
    title: 'Main Stage Session 02',
    description: 'Panel: Building at the Frontier — AI, Hardware & Women-Led Innovation',
    style: 'bg-wmc-violet/[0.07] border-wmc-violet/25',
    dot: 'bg-wmc-violet-light',
  },
  {
    type: 'single',
    time: '12:45 PM',
    title: 'Networking Lunch',
    description: 'Connect with makers, mentors, and leaders',
    style: 'bg-white/[0.03] border-white/10',
    dot: 'bg-white/30',
  },
  {
    type: 'parallel',
    time: '1:30 PM',
    tracks: [
      { label: 'Track A — Build', title: 'From Hackathon to Startup', color: 'border-wmc-violet/40 text-wmc-violet-light' },
      { label: 'Track B — Tech', title: 'Building with AI: Workshop', color: 'border-wmc-gold/40 text-wmc-gold' },
      { label: 'Track C — Impact', title: 'Social Innovation: Tech for Bharat', color: 'border-pink-700/40 text-pink-300' },
    ],
  },
  {
    type: 'parallel',
    time: '2:30 PM',
    tracks: [
      { label: 'Track A — Build', title: 'Product Thinking for Founders', color: 'border-wmc-violet/40 text-wmc-violet-light' },
      { label: 'Track B — Tech', title: 'Hardware & IoT for Makers', color: 'border-wmc-gold/40 text-wmc-gold' },
      { label: 'Track C — Impact', title: 'Funding Your Idea', color: 'border-pink-700/40 text-pink-300' },
    ],
  },
  {
    type: 'single',
    time: '3:30 PM',
    title: 'Main Stage Session 03',
    description: 'Panel: Founders on the Ground — What it really takes to build as a woman in India',
    style: 'bg-wmc-violet/[0.07] border-wmc-violet/25',
    dot: 'bg-wmc-violet-light',
  },
  {
    type: 'single',
    time: '4:00 PM',
    title: 'Unconference',
    description: 'Open-format, participant-led sessions across multiple spaces',
    style: 'bg-pink-900/10 border-pink-700/25',
    dot: 'bg-pink-400',
  },
  {
    type: 'single',
    time: '4:30 PM',
    title: 'Main Stage Session 04 — Impact Meet',
    description: 'Recognition ceremony & memento distribution by Anoop Ambika (CEO, KSUM) & Balagopal Chandrasekhar (Chairman, KSIDC)',
    style: 'bg-wmc-gold/[0.07] border-wmc-gold/25',
    dot: 'bg-wmc-gold',
  },
  {
    type: 'single',
    time: '5:30 PM',
    title: 'Conclusion',
    description: 'Closing remarks & end of WMC 2026',
    style: 'bg-white/[0.03] border-white/10',
    dot: 'bg-white/30',
  },
]

export default function Agenda() {
  return (
    <section id="agenda" className="py-24 md:py-32 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="h-px w-6 bg-wmc-gold/60" />
            <span className="text-wmc-gold/70 text-xs tracking-[0.3em] uppercase font-sans">Schedule</span>
            <div className="h-px w-6 bg-wmc-gold/60" />
          </div>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-4">
            Day Agenda
          </h2>
          <p className="text-white/50 font-sans text-sm">
            14 March 2026 · 10:00 AM – 5:30 PM IST
          </p>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap justify-center gap-4 mb-12 text-xs font-sans">
          <div className="flex items-center gap-2 text-white/50"><div className="w-2 h-2 rounded-full bg-wmc-violet-light" /><span>Main Stage</span></div>
          <div className="flex items-center gap-2 text-white/50"><div className="w-2 h-2 rounded-full bg-wmc-gold" /><span>Ceremony</span></div>
          <div className="flex items-center gap-2 text-white/50"><div className="w-2 h-2 rounded-full bg-pink-400" /><span>Unconference</span></div>
          <div className="flex items-center gap-2 text-white/50"><div className="w-2 h-2 rounded-full bg-white/30" /><span>Logistics</span></div>
        </div>

        {/* Timeline */}
        <div className="relative">
          <div className="absolute left-[88px] md:left-[100px] top-0 bottom-0 w-px timeline-line opacity-30" />

          <div className="space-y-4">
            {agendaItems.map((item, i) => {
              if (item.type === 'parallel') {
                return (
                  <div key={i} className="flex gap-6 md:gap-8 group">
                    {/* Time */}
                    <div className="w-[72px] md:w-[84px] text-right shrink-0 pt-3">
                      <span className="text-white/40 font-sans text-xs md:text-sm">{item.time}</span>
                    </div>
                    {/* Dot */}
                    <div className="relative flex items-start pt-3">
                      <div className="w-3 h-3 rounded-full mt-1 shrink-0 bg-wmc-gold/60 ring-4 ring-wmc-dark" />
                    </div>
                    {/* Parallel tracks block */}
                    <div className="flex-1">
                      <div className="text-white/30 text-xs font-sans uppercase tracking-widest mb-2">Parallel Tracks</div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        {item.tracks.map((track) => (
                          <div key={track.label} className={`rounded-lg p-3 border bg-white/[0.03] ${track.color.split(' ')[0]}`}>
                            <div className={`text-xs font-sans font-bold mb-1 ${track.color.split(' ')[1]}`}>{track.label}</div>
                            <div className="text-white/70 text-xs font-sans">{track.title}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )
              }

              return (
                <div key={i} className="flex gap-6 md:gap-8 group">
                  <div className="w-[72px] md:w-[84px] text-right shrink-0 pt-3">
                    <span className="text-white/40 font-sans text-xs md:text-sm">{item.time}</span>
                  </div>
                  <div className="relative flex items-start pt-3">
                    <div className={`w-3 h-3 rounded-full mt-1 shrink-0 ${item.dot} ring-4 ring-wmc-dark group-hover:scale-125 transition-transform duration-200`} />
                  </div>
                  <div className={`flex-1 rounded-xl p-4 border ${item.style} group-hover:bg-white/[0.04] transition-colors duration-200`}>
                    <h4 className="font-sans font-semibold text-white text-sm md:text-base mb-1">{item.title}</h4>
                    <p className="text-white/50 font-sans text-xs md:text-sm leading-relaxed">{item.description}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
