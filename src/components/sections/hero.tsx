
import { SOCIAL_LINKS } from '@/lib/data';
import HeroCarousel from '@/components/ui/hero-carousel';
import { ChevronDown } from 'lucide-react';

function ScrollIndicator() {
    return (
        <a href="#biography" aria-label="Scroll down" className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20">
            <div className="w-8 h-14 rounded-full border-2 border-white/50 flex items-center justify-center">
                <ChevronDown className="w-6 h-6 text-white animate-bounce" style={{ animationDuration: '2s', animationIterationCount: 'infinite' }} />
            </div>
        </a>
    );
}

export default function HeroSection() {
  return (
    <section 
      id="home" 
      className="relative h-screen w-full flex items-end justify-center text-center overflow-hidden"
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
          className="font-headline text-6xl md:text-8xl font-bold uppercase text-white animate-reveal"
          style={{
            letterSpacing: '0.05em',
            textShadow: '0px 2px 10px rgba(0, 0, 0, 0.5)'
          }}
        >
          BIG NYAGZ
        </h1>
        <p 
          className="mt-2 text-lg md:text-xl text-white/90 uppercase font-light animate-reveal"
          style={{
            letterSpacing: '0.15em',
            textShadow: '0px 2px 8px rgba(0, 0, 0, 0.5)',
            animationDelay: '0.3s'
          }}
        >
          Afro-Electronic House • Nairobi
        </p>
        <div className="mt-8 flex space-x-6 animate-reveal" style={{animationDelay: '0.6s'}}>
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
      </div>
      <ScrollIndicator />
    </section>
  );
}

