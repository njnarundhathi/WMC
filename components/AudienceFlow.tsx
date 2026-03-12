import Reveal from './ui/Reveal'
import { makersSchedule, mentorsSchedule } from '@/lib/data'

const typeColor: Record<string, string> = {
  Logistics: 'bg-cream-sand text-brown',
  'Fireside Chat': 'bg-orange text-white',
  Panel: 'bg-brown text-cream',
  Talk: 'bg-orange/15 text-brown',
  Parallel: 'bg-brown/80 text-cream',
  Cultural: 'bg-orange/30 text-brown',
  Ceremony: 'bg-brown text-cream',
}

function Track({ title, color, items, count }: {
  title: string
  color: string
  items: typeof makersSchedule
  count: string
}) {
  return (
    <div className={`rounded-4xl overflow-hidden border-2 ${color}`}>
      <div className="p-6 pb-4 border-b border-current border-opacity-10">
        <div className="font-sans text-xs font-bold uppercase tracking-widest opacity-60 mb-1">{count}</div>
        <h3 className="font-serif font-black text-2xl">{title}</h3>
      </div>
      <div className="divide-y divide-current divide-opacity-10">
        {items.map((item, i) => (
          <div key={i} className="flex items-start gap-4 px-6 py-4">
            <span className="font-sans text-xs font-bold opacity-50 whitespace-nowrap mt-0.5 w-28 shrink-0">
              {item.time}
            </span>
            <div className="flex-1 min-w-0">
              <span className={`tag text-[10px] mb-1.5 inline-block ${typeColor[item.type] || 'bg-cream-sand text-brown'}`}>
                {item.type}
              </span>
              <p className="font-sans text-sm font-medium leading-snug">{item.title}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function AudienceFlow() {
  return (
    <section className="section-pad bg-cream">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <div className="section-label text-orange">
            <span className="w-5 h-px bg-orange inline-block" />
            <span>Your Day at WMC</span>
          </div>
          <h2 className="font-serif font-black text-5xl md:text-6xl text-brown leading-none mb-4">
            Different paths,<br />
            <span className="text-stroke-brown">same celebration.</span>
          </h2>
          <p className="font-sans text-brown/60 text-lg max-w-xl mb-12">
            WMC is designed for different audiences flowing through the day. Find your track below.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-6">
          <Reveal delay={0.05}>
            <Track
              title="Top Makers"
              color="border-orange bg-orange/5 text-brown"
              count="For 300 Tink Her Hack participants"
              items={makersSchedule}
            />
          </Reveal>
          <Reveal delay={0.1}>
            <Track
              title="Mentors"
              color="border-brown bg-brown text-cream"
              count="For Tink Her Hack mentors across Kerala"
              items={mentorsSchedule}
            />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
