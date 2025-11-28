
'use client';

import { ScrollReveal } from '@/components/ui/scroll-reveal';
import { AnimatedCounter } from '@/components/ui/animated-counter';
import { STREAMING_STATS, FEATURED_PLAYLISTS } from '@/lib/streaming';
import Image from 'next/image';
import { AudienceList } from '@/components/ui/audience-list';
import { LOGO_DATA } from '@/lib/logos';
import { SOCIAL_MEDIA_LINKS } from '@/lib/data';
import { Button } from '../ui/button';

function StatCard({ stat }: { stat: (typeof STREAMING_STATS)[0] }) {
  return (
    <div className="flex flex-col items-center justify-center p-4 text-center glass-card rounded-xl">
      <div className="relative w-10 h-10 mb-3">
        <Image
          src={stat.iconUrl}
          alt={`${stat.label} icon`}
          fill
          className="object-contain"
          sizes="10vw"
        />
      </div>
      <span className="text-3xl font-bold font-headline text-primary">
        <AnimatedCounter from={0} to={parseInt(stat.value.replace(/K|M/,'')) * (stat.value.includes('K') ? 1000 : stat.value.includes('M') ? 1000000 : 1)} format="short" />
      </span>
      <span className="mt-1 text-xs text-muted-foreground uppercase tracking-wider">{stat.label}</span>
    </div>
  );
}

function PlaylistMarquee() {
  const marqueeLogos = [...FEATURED_PLAYLISTS, ...FEATURED_PLAYLISTS];
  return (
    <div className="relative w-full overflow-hidden mask-image-lr">
      <div className="flex w-max animate-marquee">
        {marqueeLogos.map((playlist, index) => (
          <div key={`${playlist.name}-${index}`} className="mx-4 flex flex-col items-center justify-center flex-shrink-0 w-32">
            <div className='relative w-24 h-24 rounded-lg overflow-hidden glass-card p-2'>
              <Image
                src={playlist.artwork}
                alt={`${playlist.name} playlist artwork`}
                fill
                className="object-cover rounded-md"
                sizes="25vw"
              />
            </div>
            <p className="mt-2 text-xs text-center text-muted-foreground truncate w-full">{playlist.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function AffiliationsMarquee() {
    const marqueeLogos = [...LOGO_DATA, ...LOGO_DATA];
    return (
      <div className="relative w-full overflow-hidden mask-image-lr">
        <div className="flex w-max animate-marquee-reverse">
          {marqueeLogos.map((logo, index) => (
            <div key={`${logo.name}-${index}`} className="mx-8 flex-shrink-0 h-16 w-32 flex items-center justify-center">
                 <Image
                    src={logo.imageUrl || ''}
                    alt={`${logo.name} logo`}
                    width={120}
                    height={40}
                    className="object-contain max-h-10 w-auto"
                />
            </div>
          ))}
        </div>
      </div>
    );
  }

export default function ImpactSection() {
  return (
    <section id="impact" className="w-full py-16 px-4 space-y-16 bg-background">
      <ScrollReveal className="space-y-4 text-center">
        <h2 className="font-headline text-3xl font-bold text-white">IMPACT & REACH</h2>
        <p className="text-base text-foreground/70 leading-relaxed max-w-prose mx-auto">
          From packed international stages to millions of digital streams, Big Nyagz's sound is making waves across the globe.
        </p>
      </ScrollReveal>
      
      <div className="grid grid-cols-2 gap-4">
        {STREAMING_STATS.map((stat, index) => (
            <ScrollReveal key={stat.label} style={{animationDelay: `${index * 100}ms`}}>
                <StatCard stat={stat} />
            </ScrollReveal>
        ))}
      </div>

      <div className="space-y-8">
        <ScrollReveal>
            <h3 className="text-center font-headline text-xl font-semibold text-white mb-4">GLOBAL AUDIENCE</h3>
            <div className="glass-card p-6 rounded-xl">
                <AudienceList />
            </div>
        </ScrollReveal>
      </div>

      <div className="space-y-8">
        <ScrollReveal>
            <h3 className="text-center font-headline text-xl font-semibold text-white mb-4">PLAYLIST FEATURES</h3>
        </ScrollReveal>
        <PlaylistMarquee />
      </div>

      <div className="space-y-8">
        <ScrollReveal>
            <h3 className="text-center font-headline text-xl font-semibold text-white mb-4">AFFILIATIONS</h3>
        </ScrollReveal>
        <AffiliationsMarquee />
      </div>

      <div className="space-y-6 text-center">
        <ScrollReveal>
            <h3 className="font-headline text-xl font-semibold text-white">CONNECT</h3>
        </ScrollReveal>
        <ScrollReveal className="flex justify-center items-center gap-4 flex-wrap" style={{ animationDelay: '200ms'}}>
          {SOCIAL_MEDIA_LINKS.map((social) => (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="relative w-16 h-16 glass-card rounded-full flex items-center justify-center group transition-all duration-300 hover:scale-110"
              aria-label={social.name}
            >
              <Image
                src={social.iconUrl}
                alt={`${social.name} icon`}
                width={28}
                height={28}
                className="object-contain transition-transform duration-300 group-hover:scale-110"
              />
               <div 
                className="absolute inset-0 rounded-full transition-all duration-300 opacity-0 group-hover:opacity-100"
                style={{
                  boxShadow: `0 0 15px 3px ${social.color || 'hsl(var(--primary))'}`
                }} 
              />
            </a>
          ))}
        </ScrollReveal>
      </div>
    </section>
  );
}
