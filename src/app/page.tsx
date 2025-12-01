
import Header from '@/components/layout/header';
import HeroSection from '@/components/sections/hero';
import AboutSection from '@/components/sections/about';
import MusicSection from '@/components/sections/music';
import EventsContactSection from '@/components/sections/events-contact';
import Footer from '@/components/layout/footer';
import JourneySection from '@/components/sections/journey';
import SocialSection from '@/components/sections/social';
import ListenSection from '@/components/sections/listen';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow">
        <HeroSection />
        <AboutSection />
        <JourneySection />
        <SocialSection />
        <ListenSection />
        <MusicSection />
        <EventsContactSection />
      </main>
      <Footer />
    </div>
  );
}
