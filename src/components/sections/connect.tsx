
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
      className="group relative flex h-28 w-28 flex-shrink-0 items-center justify-center rounded-xl p-4 transition-all duration-300 ease-in-out hover:!scale-110 glass-card"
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
        className="h-12 w-12 object-contain text-white/80 transition-transform duration-300 group-hover:scale-105" 
      />
    </a>
  );
};

const ConnectMarquee = ({ links, reverse = false }: { links: SocialLink[], reverse?: boolean }) => {
    const marqueeLinks = [...links, ...links, ...links];
    return (
        <div className={cn("flex", reverse ? "animate-marquee-reverse" : "animate-marquee")}>
            {marqueeLinks.map((link, index) => (
                <div key={`${link.name}-${index}`} className="mx-3">
                    <ConnectCard link={link} />
                </div>
            ))}
        </div>
    )
}

export default function ConnectSection() {
  return (
    <section id="connect" className="relative overflow-hidden py-16 sm:py-24 animate-connect-bg">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <h2 className="section-header-underline mb-16 text-center text-4xl font-bold text-white md:text-5xl">
            Connect with Big Nyagz
          </h2>
        </ScrollReveal>

        <ScrollReveal style={{ animationDelay: '200ms' }}>
          <div className="relative w-full overflow-hidden group/marquee space-y-6">
            <div className="group-hover/marquee:[animation-play-state:paused]">
                <ConnectMarquee links={SOCIAL_MEDIA_LINKS} />
            </div>
            <div className="group-hover/marquee:[animation-play-state:paused]">
                <ConnectMarquee links={MUSIC_PLATFORM_LINKS} reverse />
            </div>
            <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-background to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-background to-transparent" />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
