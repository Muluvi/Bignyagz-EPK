
'use client';
import React from 'react';
import { ScrollReveal } from '@/components/ui/scroll-reveal';
import { SOCIAL_MEDIA_LINKS, MUSIC_PLATFORM_LINKS } from '@/lib/data';
import Image from 'next/image';
import { TiltCard } from '@/components/ui/tilt-card';
import type { SocialLink } from '@/lib/types';
import { ExternalLink } from 'lucide-react';
import { MusicPlatformsCard } from '../ui/stats/music-platforms-card';
import { SocialPlatformsCard } from '../ui/stats/social-platforms-card';
import { Separator } from '../ui/separator';
import { PlatformMarquee } from '../ui/platform-marquee';

function PlatformCard({ item }: { item: SocialLink }) {
    return (
        <TiltCard
            as="a"
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex flex-col items-center justify-center gap-2 rounded-xl glass-card p-6 aspect-square transition-all duration-300"
            style={{ '--platform-color': item.color || 'hsl(var(--primary))' } as React.CSSProperties}
        >
            <div 
              className="absolute inset-0 rounded-xl transition-all duration-300 opacity-0 group-hover:opacity-100"
              style={{
                boxShadow: `0 0 40px -5px var(--platform-color)`
              }} 
            />
            <div className="relative w-12 h-12 md:w-16 md:h-16 transition-transform duration-300 group-hover:scale-110">
                <Image
                    src={item.iconUrl || ''}
                    alt={`${item.name} logo`}
                    fill
                    className="object-contain"
                    unoptimized
                />
            </div>
            <h3 className="font-headline text-lg font-bold text-white text-center">{item.name}</h3>
            
            <div className="absolute top-3 right-3 text-white/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <ExternalLink className="w-4 h-4" />
            </div>
        </TiltCard>
    )
}

function PlatformGrid({ items }: { items: SocialLink[] }) {
    return (
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {items.map((item, index) => (
                 <ScrollReveal key={item.name} style={{ animationDelay: `${index * 100}ms`}}>
                    <PlatformCard item={item} />
                 </ScrollReveal>
            ))}
        </div>
    )
}

export default function ConnectSection() {

  return (
    <section id="connect" className="w-full py-16 px-4 space-y-16 bg-background">
      <div className="space-y-12">
        <ScrollReveal>
            <div className="space-y-4 text-center">
                <h2 className="font-headline text-3xl font-bold text-white">CONNECT WITH BIG NYAGZ</h2>
                <p className="text-base text-foreground/70 leading-relaxed max-w-prose mx-auto">
                Follow the journey, get the latest updates, and be part of a growing global community.
                </p>
            </div>
        </ScrollReveal>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <ScrollReveal style={{ animationDelay: '100ms' }}>
                <PlatformMarquee items={SOCIAL_MEDIA_LINKS} />
            </ScrollReveal>
             <ScrollReveal style={{ animationDelay: '200ms' }}>
                <SocialPlatformsCard />
            </ScrollReveal>
        </div>
      </div>
      
      <Separator className="my-16 bg-white/10" />

      <div className="space-y-12">
        <ScrollReveal>
            <div className="space-y-4 text-center">
                <h2 className="font-headline text-3xl font-bold text-white">LISTEN TO BIG NYAGZ</h2>
                <p className="text-base text-foreground/70 leading-relaxed max-w-prose mx-auto">
                Tune into the signature Afro-Electronic sound on your favorite streaming service and see the impact.
                </p>
            </div>
        </ScrollReveal>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
             <ScrollReveal style={{ animationDelay: '100ms' }}>
                <PlatformGrid items={MUSIC_PLATFORM_LINKS} />
            </ScrollReveal>
            <ScrollReveal style={{ animationDelay: '200ms' }}>
                <MusicPlatformsCard />
            </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
