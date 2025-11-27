
import Header from '@/components/layout/header';
import HeroSection from '@/components/sections/hero';
import ReleasesSection from '@/components/sections/releases';
import EventsSection from '@/components/sections/events';
import StreamingSection from '@/components/sections/streaming';
import BiographySection from '@/components/sections/biography';
import Footer from '@/components/layout/footer';
import PerformanceSection from '@/components/sections/performance';
import AffiliationsSection from '@/components/sections/affiliations';
import SocialsSection from '@/components/sections/socials';
import { ScrollReveal } from '@/components/ui/scroll-reveal';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow">
        <HeroSection />
        <ScrollReveal>
          <BiographySection />
        </ScrollReveal>
        <ScrollReveal>
          <StreamingSection />
        </ScrollReveal>
        <ScrollReveal>
          <SocialsSection />
        </ScrollReveal>
        <ScrollReveal>
          <ReleasesSection />
        </ScrollReveal>
        <ScrollReveal>
          <PerformanceSection />
        </ScrollReveal>
        <ScrollReveal>
          <AffiliationsSection />
        </ScrollReveal>
        <ScrollReveal>
          <EventsSection />
        </ScrollReveal>
      </main>
      <Footer />
    </div>
  );
}
