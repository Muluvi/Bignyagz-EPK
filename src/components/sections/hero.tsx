import Link from 'next/link';
import { SOCIAL_LINKS } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { ArrowDown } from 'lucide-react';

export default function HeroSection() {
  return (
    <section id="hero" className="relative h-screen w-full flex items-center justify-center text-center overflow-hidden">
      <div className="absolute inset-0 animated-gradient" />
      <div className="absolute inset-0 bg-black/60" />
      
      <div className="relative z-10 flex flex-col items-center p-4">
        <h1 className="font-headline text-6xl md:text-8xl lg:text-9xl font-bold uppercase tracking-tighter text-white drop-shadow-lg">
          BIG NYAGZ
        </h1>
        <p className="mt-4 text-lg md:text-2xl text-primary max-w-2xl">
          Afro-Electronic House Pioneer from Nairobi
        </p>
        <div className="mt-8 flex space-x-4">
          {SOCIAL_LINKS.slice(0, 3).map(({ name, url, Icon }) => (
            <a
              key={name}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={name}
              className="p-3 rounded-full bg-white/10 text-white hover:bg-primary hover:text-primary-foreground transition-all duration-300 transform hover:scale-110"
            >
              <Icon className="h-6 w-6" />
            </a>
          ))}
        </div>
        <Button asChild size="lg" className="mt-12 group" variant="outline">
          <Link href="#biography">
            Explore My Sound
            <ArrowDown className="ml-2 h-4 w-4 transition-transform group-hover:translate-y-1" />
          </Link>
        </Button>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <ArrowDown className="h-6 w-6 text-white/50 animate-bounce" />
      </div>
    </section>
  );
}
