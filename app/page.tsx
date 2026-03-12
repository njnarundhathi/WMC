import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Marquee from '@/components/ui/Marquee'
import Programs from '@/components/Programs'
import Story from '@/components/Story'
import Impact from '@/components/Impact'
import Schedule from '@/components/Schedule'
import AudienceFlow from '@/components/AudienceFlow'
import ParallelSessions from '@/components/ParallelSessions'
import Speakers from '@/components/Speakers'
import ImpactSummit from '@/components/ImpactSummit'
import Cultural from '@/components/Cultural'
import Recognition from '@/components/Recognition'
import Closing from '@/components/Closing'
import Footer from '@/components/Footer'
import { marqueeWords } from '@/lib/data'

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />

      {/* Orange marquee */}
      <div className="bg-orange">
        <Marquee
          words={marqueeWords}
          bg=""
          textColor="text-white"
          separator="✦"
        />
      </div>

      <Programs />
      <Story />

      {/* Dark marquee */}
      <div className="bg-brown">
        <Marquee
          words={['IMPACT', '67 VENUES', '2838 MAKERS', '1393 PROJECTS', '87.86% CHECKIN', 'TINK HER HACK 4.0']}
          bg=""
          textColor="text-orange"
          separator="·"
          speed="animate-marquee-slow"
        />
      </div>

      <Impact />
      <Schedule />
      <AudienceFlow />
      <ParallelSessions />
      <Speakers />
      <ImpactSummit />
      <Cultural />
      <Recognition />
      <Closing />
      <Footer />
    </main>
  )
}
