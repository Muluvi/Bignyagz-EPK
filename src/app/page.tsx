
import Header from '@/components/layout/header';
import HeroSection from '@/components/sections/hero';
import AboutSection from '@/components/sections/about';
import MusicSection from '@/components/sections/music';
import EventsContactSection from '@/components/sections/events-contact';
import Footer from '@/components/layout/footer';
import SocialSection from '@/components/sections/social';
import CollaboratorsSection from '@/components/sections/collaborators';
import StyleSoundSection from '@/components/sections/style-sound';
import EventsShowcase from '@/components/sections/events-showcase';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow w-full">
        <HeroSection />
        <AboutSection />
        <div className="max-w-screen-xl mx-auto">
          <CollaboratorsSection />
        </div>
        <StyleSoundSection />
        <SocialSection />
        <div className="max-w-screen-xl mx-auto">
          <MusicSection />
          <EventsShowcase />
          <EventsContactSection />
        </div>
      </main>
      <Footer />
    </div>
  );
}
