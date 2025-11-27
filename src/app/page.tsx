import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import HeroSection from '@/components/sections/hero';
import BiographySection from '@/components/sections/biography';
import TrackSpotlightSection from '@/components/sections/track-spotlight';
import PerformancesSection from '@/components/sections/performances';
import ReleasesSection from '@/components/sections/releases';
import StreamingSection from '@/components/sections/streaming';
import EventsSection from '@/components/sections/events';
import PressSection from '@/components/sections/press';
import PartnersSection from '@/components/sections/partners';
import MarqueeSection from '@/components/sections/marquee';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-grow">
        <HeroSection />
        <BiographySection />
        <TrackSpotlightSection />
        <PerformancesSection />
        <ReleasesSection />
        <StreamingSection />
        <EventsSection />
        <MarqueeSection />
        <PartnersSection />
        <PressSection />
      </main>
      <Footer />
    </div>
  );
}
