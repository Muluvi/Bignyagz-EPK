import Header from '@/components/layout/header';
import HeroSection from '@/components/sections/hero';
import LiveMomentsSection from '@/components/sections/live-moments';
import ReleasesSection from '@/components/sections/releases';
import EventsSection from '@/components/sections/events';
import StreamingSection from '@/components/sections/streaming';
import BiographySection from '@/components/sections/biography';
import Footer from '@/components/layout/footer';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow">
        <HeroSection />
        <BiographySection />
        <LiveMomentsSection />
        <ReleasesSection />
        <EventsSection />
        <StreamingSection />
      </main>
      <Footer />
    </div>
  );
}
