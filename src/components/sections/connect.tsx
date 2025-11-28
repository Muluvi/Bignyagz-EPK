
'use client';

import { SOCIAL_MEDIA_LINKS, MUSIC_PLATFORM_LINKS } from '@/lib/data';
import type { SocialLink } from '@/lib/types';
import { ScrollReveal } from '../ui/scroll-reveal';
import Image from 'next/image';
import { cn } from '@/lib/utils';

const ConnectCard = ({ link }: { link: SocialLink }) => {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={link.name}
      className="group relative flex h-28 w-28 md:h-32 md:w-32 items-center justify-center rounded-xl glass-card p-4 transition-all duration-300 ease-in-out hover:!scale-110 hover:border-primary/50 border border-transparent"
      style={{'--glow-color': link.color} as React.CSSProperties}
    >
      <div 
        className={cn(
          "absolute inset-0 rounded-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100",
          "bg-[radial-gradient(circle_at_center,var(--glow-color,hsl(var(--primary)/0.15)),transparent_60%)]"
        )}
      />
       <Image 
        src={link.iconUrl} 
        alt={`${link.name} logo`} 
        width={64} 
        height={64} 
        className="h-12 w-12 md:h-16 md:w-16 object-contain text-white/80 transition-transform duration-300 group-hover:scale-105" 
      />
    </a>
  );
};

export default function ConnectSection() {
  const allLinks = [...SOCIAL_MEDIA_LINKS, ...MUSIC_PLATFORM_LINKS];

  return (
    <section id="connect" className="relative overflow-hidden py-16 sm:py-24 animate-connect-bg">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <h2 className="section-header-underline mb-16 text-center text-4xl font-bold text-white md:text-5xl">
            Connect with Big Nyagz
          </h2>
        </ScrollReveal>

        <ScrollReveal style={{ animationDelay: '200ms' }}>
          <div className="mx-auto max-w-4xl">
            <div className="flex flex-wrap justify-center gap-4 md:gap-6">
              {allLinks.map((link, index) => (
                <ConnectCard key={index} link={link} />
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
