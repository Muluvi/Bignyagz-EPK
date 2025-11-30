
'use client';
import React from 'react';
import { ScrollReveal } from '@/components/ui/scroll-reveal';
import { ALL_PLATFORM_LINKS } from '@/lib/data';
import Image from 'next/image';
import { useEffect, useState, useRef } from 'react';
import type { SocialLink } from '@/lib/types';


function ConnectMarquee() {
  const [shuffledLinks, setShuffledLinks] = useState<SocialLink[]>([]);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    // This now runs only on the client, after the initial render
    const shuffled = [...ALL_PLATFORM_LINKS].sort(() => Math.random() - 0.5);
    setShuffledLinks([...shuffled, ...shuffled]);
  }, []);

  if (!isMounted) {
    return null; // Or a loading skeleton to prevent layout shift
  }

  return (
    <div className="relative w-full overflow-hidden mask-image-lr py-4">
      <div className="flex w-max animate-marquee">
        {shuffledLinks.map((item, index) => (
          <a
            key={`${item.name}-${index}`}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mx-12 flex-shrink-0 h-24 w-48 flex items-center justify-center group transition-all duration-300"
            aria-label={item.name}
          >
            <Image
                src={item.iconUrl || ''}
                alt={`${item.name} logo`}
                width={160}
                height={60}
                className="object-contain max-h-16 w-auto transition-transform duration-300 group-hover:scale-110"
                unoptimized
            />
            <div 
              className="absolute inset-0 rounded-full transition-all duration-300 opacity-0 group-hover:opacity-100"
              style={{
                boxShadow: `0 0 40px 8px ${item.color || 'hsl(var(--primary))'}`
              }} 
            />
          </a>
        ))}
      </div>
    </div>
  );
}


export default function ConnectSection() {

  return (
    <section id="connect" className="w-full py-16 px-4 space-y-12 bg-background">
      <ScrollReveal>
        <div className="space-y-4 text-center">
            <h2 className="font-headline text-3xl font-bold text-white">CONNECT WITH BIG NYAGZ</h2>
            <p className="text-base text-foreground/70 leading-relaxed max-w-prose mx-auto">
            Follow the journey and tune into the sound across social media and music platforms.
            </p>
        </div>
      </ScrollReveal>

      <div className="space-y-8">
        <ConnectMarquee />
      </div>

    </section>
  );
}
