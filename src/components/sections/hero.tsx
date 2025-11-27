
import { SOCIAL_LINKS } from '@/lib/data';
import HeroCarousel from '@/components/ui/hero-carousel';
import { Mouse } from 'lucide-react';

export default function HeroSection() {
  return (
    <section 
      id="home" 
      className="relative h-screen w-full flex items-end justify-center text-center overflow-hidden"
      style={{ viewTimelineName: '--section-home' }}
    >
      <HeroCarousel />
      <div 
        className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"
        style={{
          background: 'linear-gradient(to top, hsl(var(--background)) 0%, hsla(var(--background), 0) 50%)'
        }}
      />
      <div className="relative z-10 flex flex-col items-center p-4 pb-24 md:pb-32 w-full">
        <h1 
          className="font-headline text-6xl md:text-8xl font-bold uppercase text-white"
          style={{
            letterSpacing: '0.05em',
            textShadow: '0px 2px 10px rgba(0, 0, 0, 0.5)'
          }}
        >
          BIG NYAGZ
        </h1>
        <p 
          className="mt-2 text-lg md:text-xl text-white/90 uppercase font-light"
          style={{
            letterSpacing: '0.15em',
            textShadow: '0px 2px 8px rgba(0, 0, 0, 0.5)'
          }}
        >
          Afro-Electronic House • Nairobi
        </p>
        <div className="mt-8 flex space-x-6">
          {SOCIAL_LINKS.map(({ name, url, Icon }) => (
            <a
              key={name}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={name}
              className="text-white/80 hover:text-white hover:scale-110 transition-all duration-300"
            >
              <Icon className="h-6 w-6" />
            </a>
          ))}
        </div>
        <div className="absolute bottom-8 flex flex-col items-center gap-2 text-white/70 animate-scroll-indicator">
          <Mouse className="h-8 w-8" />
          <span className="text-xs uppercase tracking-widest">Scroll</span>
        </div>
      </div>
    </section>
  );
}
