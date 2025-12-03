
'use client';

import Image from 'next/image';
import { RELEASES } from '@/lib/releases';
import type { Release } from '@/lib/releases';
import { ScrollReveal } from '../ui/scroll-reveal';
import { useEffect, useState } from 'react';
import { ReleaseListItem } from '../ui/release-list-item';
import { Music as MusicIcon } from 'lucide-react';

function FeaturedReleasesMarquee({ releases }: { releases: Release[] }) {
  const marqueeItems = [...releases, ...releases];

  return (
    <div className="relative w-full overflow-hidden mask-image-lr group py-4">
      <div className="flex w-max animate-marquee-fast group-hover:[animation-play-state:paused]">
        {marqueeItems.map((release, index) => (
          <div
            key={`${release.id}-${index}`}
            className="mx-4 flex-shrink-0 w-64 h-64 group/item"
          >
            <div className="relative w-full h-full rounded-lg overflow-hidden animate-border-glow">
              <Image
                src={release.artwork}
                alt={`Artwork for ${release.title}`}
                fill
                className="object-cover transition-transform duration-300 group-hover/item:scale-110"
                sizes="33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 p-4">
                <h3 className="font-headline text-lg font-bold text-white">
                  {release.title}
                </h3>
                <p className="text-sm text-muted-foreground">{release.artist}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}


function Waveform() {
  const [barStyles, setBarStyles] = useState<React.CSSProperties[]>([]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setBarStyles(
          Array.from({ length: 50 }).map(() => ({
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${1 + Math.random() * 1.5}s`,
          }))
      );
    }
  }, []);

  if (barStyles.length === 0) return null;

  return (
    <div className="waveform">
      {barStyles.map((style, i) => (
        <div
          key={i}
          className="waveform-bar"
          style={{
            left: `${i * 2}%`,
            ...style,
          }}
        />
      ))}
    </div>
  );
}


export default function MusicSection() {
  const allReleases = RELEASES;
  const featuredReleases = allReleases.filter(r => r.featured);
  const releasesWithLinks = allReleases.filter(r => r.links && r.links.length > 0);

  return (
    <section id="music" className="relative w-full py-12 bg-background overflow-hidden">
      <Waveform />
      <div className="max-w-screen-xl mx-auto px-4">
        <ScrollReveal className="space-y-4 text-center relative z-10">
            <h2 className="font-headline text-3xl font-bold text-white flex items-center justify-center gap-3"><MusicIcon className="w-8 h-8 text-primary"/>MUSIC & DISCOGRAPHY</h2>
            <p className="text-base text-foreground/70 leading-relaxed max-w-prose mx-auto">
            Explore the signature Afro-Electronic sound of Big Nyagz. Dive into the latest releases and discover the tracks making waves.
            </p>
        </ScrollReveal>
        
        <div className="relative z-10 mt-8">
            <FeaturedReleasesMarquee releases={featuredReleases} />
        </div>

        <div className="space-y-4 relative z-10 mt-12">
            <div className="max-w-3xl mx-auto flex flex-col gap-2">
                {releasesWithLinks.map((release, index) => (
                    <ReleaseListItem key={release.id} release={release} index={index} />
                ))}
            </div>
        </div>
      </div>
    </section>
  );
}
