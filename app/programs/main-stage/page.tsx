import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Main Stage — WMC 2026',
  description: '3 panel discussions featuring 12+ speakers at Women Makers Celebration 2026.',
}

type PanelSpeaker = {
  name: string
  role: string
  org: string
  photo?: string
  initials: string
  color: string
  linkedin?: string
}

const panels = [
  {
    number: '01',
    format: 'Panel Discussion',
    title: 'Beyond the First Build: What\'s Next for Makers?',
    color: 'border-wmc-violet/30 bg-wmc-violet/5',
    numberColor: 'text-wmc-violet/30',
    speakers: [
      {
        name: 'Aksa Rose',
        role: 'AI/ML Developer',
        org: '',
        photo: 'https://avatars.githubusercontent.com/u/117498997?v=4',
        initials: 'AR',
        color: 'from-pink-600 to-rose-800',
        linkedin: 'https://www.linkedin.com/in/aksa-rose/',
      },
      {
        name: 'Varsha Shaheen',
        role: 'R&D Engineer',
        org: 'Lascade',
        photo: 'https://avatars.githubusercontent.com/u/97077639?v=4',
        initials: 'VS',
        color: 'from-teal-600 to-cyan-800',
        linkedin: 'https://www.linkedin.com/in/varsha-shaheen/',
      },
      {
        name: 'Irene Anna Kurien',
        role: 'Software Engineer',
        org: 'Zerodha',
        photo: 'https://d112y698adiu2z.cloudfront.net/photos/production/user_photos/001/456/559/datas/profile.jpeg',
        initials: 'IK',
        color: 'from-blue-600 to-indigo-800',
        linkedin: 'https://www.linkedin.com/in/irenekurien/',
      },
      {
        name: 'Sumeeti Lalwani',
        role: 'Software Engineer',
        org: '',
        photo: 'https://avatars.githubusercontent.com/u/17204163?v=4',
        initials: 'SL',
        color: 'from-purple-600 to-violet-800',
        linkedin: 'https://www.linkedin.com/in/sumeetilalwani/',
      },
    ] as PanelSpeaker[],
  },
  {
    number: '02',
    format: 'Panel Discussion',
    title: 'New World, New Opportunities: How Do We Prepare Ourselves?',
    color: 'border-wmc-gold/30 bg-wmc-gold/5',
    numberColor: 'text-wmc-gold/30',
    speakers: [
      {
        name: 'Alosh Denny',
        role: 'AI Engineer',
        org: '',
        photo: 'https://avatars.githubusercontent.com/u/97750960?v=4',
        initials: 'AD',
        color: 'from-orange-600 to-amber-800',
        linkedin: 'https://www.linkedin.com/in/aloshdenny/',
      },
      {
        name: 'Jogin Francis',
        role: 'Lead Fablab Kerala',
        org: 'Kerala Startup Mission',
        photo: 'https://www.fablabs.io/media/W1siZiIsIjIwMjMvMDQvMjgvMDUvNDYvNTIvYTg2YTQ2NWYtM2IyMS00YzAwLTkwZTMtYWE5MDUyOTg0MTNhL3Bob3RvXzIwMjMtMDQtMjhfMTEtMTUtMTMuanBnIl0sWyJwIiwidGh1bWIiLCIxNTB4MTUwIyJdXQ/photo_2023-04-28_11-15-13.jpg?sha=61d59806565fa6e0',
        initials: 'JF',
        color: 'from-green-600 to-emerald-800',
        linkedin: 'https://www.linkedin.com/in/jogin-francis/',
      },
      {
        name: 'Saneem Perinkadakkat',
        role: 'Co-founder',
        org: 'Desh Keyboard',
        initials: 'SP',
        color: 'from-yellow-600 to-orange-800',
        linkedin: 'https://www.linkedin.com/in/xaneem/',
      },
    ] as PanelSpeaker[],
  },
  {
    number: '03',
    format: 'Panel Discussion',
    title: 'Women in Kerala: The Progress We Celebrate, The Gaps We Ignore',
    color: 'border-pink-700/30 bg-pink-900/5',
    numberColor: 'text-pink-700/40',
    speakers: [
      {
        name: 'Meenakshi Sajeev',
        role: 'Tech Writer, Translator',
        org: '',
        initials: 'MS',
        color: 'from-rose-600 to-pink-800',
        linkedin: 'https://in.linkedin.com/in/meenakshi-sajeev-bbb286b6',
      },
      {
        name: 'Shreya Krishnan',
        role: 'Managing Director — India',
        org: 'AnitaB.org',
        photo: 'https://idronline.org/wp-content/uploads/2024/10/shreya-krishnan.jpg',
        initials: 'SK',
        color: 'from-violet-600 to-purple-800',
        linkedin: 'https://www.linkedin.com/in/shreya-krishnan-3190098/',
      },
      {
        name: 'Nidhi Sudhan',
        role: 'Co-founder',
        org: 'Citizen Digital Foundation',
        photo: 'https://www.indianspeakerbureau.com/img/1704889670_nidhi-p1.jpg',
        initials: 'NS',
        color: 'from-sky-600 to-blue-800',
        linkedin: 'https://www.linkedin.com/in/nidhi-sudhan/',
      },
    ] as PanelSpeaker[],
  },
]

function SpeakerCard({ speaker }: { speaker: PanelSpeaker }) {
  return (
    <a
      href={speaker.linkedin || '#'}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-4 p-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 hover:border-wmc-gold/30 transition-all duration-200 group"
    >
      <div className="relative shrink-0">
        {speaker.photo ? (
          <div className="w-14 h-14 rounded-full overflow-hidden bg-slate-800">
            <img
              src={speaker.photo}
              alt={speaker.name}
              width={56}
              height={56}
              className="w-full h-full object-cover"
            />
          </div>
        ) : (
          <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${speaker.color} flex items-center justify-center`}>
            <span className="font-serif font-bold text-white text-sm">{speaker.initials}</span>
          </div>
        )}
        <div className="absolute inset-0 rounded-full border border-wmc-gold/10 group-hover:border-wmc-gold/40 transition-colors" />
      </div>
      <div className="min-w-0">
        <div className="font-sans font-semibold text-white text-sm group-hover:text-wmc-gold transition-colors leading-tight">
          {speaker.name}
        </div>
        <div className="text-white/40 text-xs font-sans leading-tight mt-0.5">{speaker.role}</div>
        {speaker.org && <div className="text-wmc-gold/60 text-xs font-sans mt-0.5">{speaker.org}</div>}
      </div>
    </a>
  )
}

export default function MainStagePage() {
  return (
    <main className="min-h-screen bg-wmc-dark text-white">
      {/* Back nav */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-wmc-dark/90 backdrop-blur-md border-b border-wmc-gold/20">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-white/60 hover:text-wmc-gold transition-colors text-sm font-sans">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to WMC 2026
          </Link>
          <span className="font-serif text-wmc-gold font-bold">WMC 2026</span>
        </div>
      </div>

      {/* Hero */}
      <div className="pt-32 pb-20 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-wmc-violet/10 to-transparent pointer-events-none" />
        <div className="max-w-4xl mx-auto relative">
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="text-wmc-violet-light text-xs tracking-[0.3em] uppercase font-sans bg-wmc-violet/20 px-3 py-1 rounded-full">
              Program Track
            </span>
          </div>
          <h1 className="font-serif text-5xl md:text-7xl font-bold text-white mb-4">
            Main Stage
          </h1>
          <p className="text-white/60 font-sans text-lg md:text-xl mb-8 max-w-2xl">
            Three panel discussions with builders, engineers, and changemakers shaping what's next for women in tech.
          </p>
          <div className="flex flex-wrap gap-6 text-sm font-sans text-white/50">
            <span className="flex items-center gap-2"><span className="text-wmc-gold">📅</span> 14 March 2026</span>
            <span className="flex items-center gap-2"><span className="text-wmc-gold">🎤</span> 3 Panel Discussions</span>
            <span className="flex items-center gap-2"><span className="text-wmc-gold">👥</span> 10+ Speakers</span>
          </div>
        </div>
      </div>

      {/* Panels */}
      <div className="px-6 pb-32">
        <div className="max-w-4xl mx-auto space-y-10">
          {panels.map((panel) => (
            <div key={panel.number} className={`rounded-2xl border ${panel.color} overflow-hidden`}>
              {/* Panel header */}
              <div className="px-8 py-6 border-b border-white/10 flex items-start gap-5">
                <span className={`font-serif text-5xl font-bold leading-none shrink-0 ${panel.numberColor}`}>
                  {panel.number}
                </span>
                <div>
                  <div className="text-white/30 text-xs font-sans uppercase tracking-widest mb-1">{panel.format}</div>
                  <h2 className="font-serif text-xl md:text-2xl font-bold text-white leading-snug">
                    {panel.title}
                  </h2>
                </div>
              </div>

              {/* Speakers */}
              <div className="px-8 py-6">
                <p className="text-white/25 text-xs font-sans uppercase tracking-widest mb-4">Panelists</p>
                <div className="grid sm:grid-cols-2 gap-3">
                  {panel.speakers.map((speaker) => (
                    <SpeakerCard key={speaker.name} speaker={speaker} />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
