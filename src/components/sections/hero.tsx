
import Link from 'next/link';
import { SOCIAL_LINKS } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { ArrowDown } from 'lucide-react';
import HeroCarousel from '@/components/ui/hero-carousel';
import { Music } from 'lucide-react';

export default function HeroSection() {
  return (
    <section id="home" className="relative h-screen w-full flex items-center justify-center text-center overflow-hidden">
      <HeroCarousel />
      <div className="relative z-10 flex flex-col items-center p-4">
        <div className="relative mb-4">
          <Music className="w-16 h-16 text-white/80 animate-pulse-glow" />
        </div>
        <h1 className="font-headline text-6xl md:text-8xl lg:text-9xl font-bold uppercase tracking-tighter text-white drop-shadow-lg animate-shimmer bg-clip-text text-transparent bg-[linear-gradient(110deg,#7DF9FF,45%,#FF8B3D,55%,#7DF9FF)] bg-[length:200%_100%]">
          BIG NYAGZ
        </h1>
        <p className="mt-4 text-lg md:text-2xl text-primary max-w-2xl animate-fade-in-delay">
          Afro-Electronic House Pioneer | Nairobi
        </p>
        <div className="mt-8 flex space-x-4">
          {SOCIAL_LINKS.map(({ name, url, Icon }) => (
            <a
              key={name}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={name}
              className="p-3 rounded-full bg-white/10 text-white hover:bg-white/20 backdrop-blur-sm transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg"
            >
              <Icon className="h-6 w-6" />
            </a>
          ))}
        </div>
        <div className="mt-12 flex space-x-4">
          <Button asChild size="lg" className="group animate-float bg-gradient-to-r from-primary to-accent text-primary-foreground hover:scale-105 hover:shadow-lg transition-transform">
            <Link href="#music">
              Explore My Sound
              <ArrowDown className="ml-2 h-4 w-4 transition-transform group-hover:translate-y-1" />
            </Link>
          </Button>
          <Button asChild size="lg" className="group animate-float" variant="outline">
            <Link href="#contact">
              Book Me
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
