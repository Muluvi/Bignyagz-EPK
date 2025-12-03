
import Header from '@/components/layout/header';
import HeroSection from '@/components/sections/hero';
import AboutSection from '@/components/sections/about';
import MusicSection from '@/components/sections/music';
import EventsContactSection from '@/components/sections/events-contact';
import Footer from '@/components/layout/footer';
import JourneySection from '@/components/sections/journey';
import SocialSection from '@/components/sections/social';
import CollaboratorsSection from '@/components/sections/collaborators';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow w-full">
        <HeroSection />
        <AboutSection />
        <div className="max-w-screen-xl mx-auto">
          <JourneySection />
        </div>
        <CollaboratorsSection />
        <div className="max-w-screen-xl mx-auto">
          <SocialSection />
          <MusicSection />
          <EventsContactSection />
        </div>
      </main>
      <Footer />
    </div>
  );
}
