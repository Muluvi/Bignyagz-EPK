import HeroSection from '@/components/sections/hero';
import LiveMomentsSection from '@/components/sections/live-moments';
import ReleasesSection from '@/components/sections/releases';
import EventsSection from '@/components/sections/events';
import StreamingSection from '@/components/sections/streaming';
import BiographySection from '@/components/sections/biography';
import { Music } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-black">
      <header className="fixed top-0 left-0 w-full z-20 p-4 flex items-center gap-2 text-white/60">
        <Music className="w-8 h-8" />
      </header>
      <main className="flex-grow">
        <HeroSection />
        <BiographySection />
        <LiveMomentsSection />
        <ReleasesSection />
        <EventsSection />
        <StreamingSection />
      </main>
    </div>
  );
}
