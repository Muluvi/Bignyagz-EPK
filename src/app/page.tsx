
import Header from '@/components/layout/header';
import HeroSection from '@/components/sections/hero';
import AboutSection from '@/components/sections/about';
import ConnectSection from '@/components/sections/connect';
import MusicSection from '@/components/sections/music';
import EventsContactSection from '@/components/sections/events-contact';
import Footer from '@/components/layout/footer';
import ImpactSection from '@/components/sections/impact';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow">
        <HeroSection />
        <AboutSection />
        <ConnectSection />
        <ImpactSection />
        <MusicSection />
        <EventsContactSection />
      </main>
      <Footer />
    </div>
  );
}
