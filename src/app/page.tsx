import HeroSection from '@/components/sections/hero';
import { Music } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
       <div className="absolute top-4 left-4 z-20 flex items-center gap-2 opacity-60">
        <Music className="w-10 h-10" />
      </div>
      <main className="flex-grow">
        <HeroSection />
      </main>
    </div>
  );
}
