
'use client';

import Image from 'next/image';
import { RELEASES } from '@/lib/releases';
import type { Release } from '@/lib/releases';
import { MUSIC_PLATFORM_LINKS } from '@/lib/data';
import { ScrollReveal } from '../ui/scroll-reveal';
import { Button } from '../ui/button';
import { useEffect, useState } from 'react';
import { ReleaseListItem } from '../ui/release-list-item';
import { Separator } from '../ui/separator';
import { AudioPlayer } from '../ui/audio-player';

function ReleaseCard({ release, index }: { release: Release, index: number }) {
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => setIsMounted(true), []);

  if (!isMounted) return null;

  const linksToShow = release.links?.map(link => {
    const platform = MUSIC_PLATFORM_LINKS.find(p => p.name === link.platform);
    return platform ? { ...platform, url: link.url } : null;
  }).filter(Boolean);

  const platforms = linksToShow && linksToShow.length > 0 ? linksToShow : MUSIC_PLATFORM_LINKS.filter(p => release.links?.some(l => l.platform === p.name));

  return (
    <ScrollReveal
      className="glass-card rounded-xl overflow-hidden animate-border-glow"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="relative aspect-square w-full">
        <Image
          src={release.artwork}
          alt={`Artwork for ${release.title}`}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 90vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        {release.previewUrl && (
          <div className="absolute bottom-0 left-0 right-0 p-4">
            <AudioPlayer src={release.previewUrl} />
          </div>
        )}
      </div>
      <div className="p-4 space-y-4">
        <div>
          <h3 className="font-headline text-lg font-bold text-white">{release.title}</h3>
          <p className="text-sm text-muted-foreground">{release.artist}</p>
          <p className="text-xs text-primary/80 mt-1">{release.releaseDate}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {platforms.map(platform => platform && (
            <Button
              key={platform.name}
              size="sm"
              variant="outline"
              asChild
              className="bg-white/5 border-white/10 hover:bg-white/10"
            >
              <a href={platform.url} target="_blank" rel="noopener noreferrer">
                <Image src={platform.iconUrl} alt={platform.name} width={20} height={20} />
                <span className="ml-2">{platform.name}</span>
              </a>
            </Button>
          ))}
        </div>
      </div>
    </ScrollReveal>
  );
}


function Waveform() {
  const [barStyles, setBarStyles] = useState<React.CSSProperties[] | null>(null);

  useEffect(() => {
    const styles = Array.from({ length: 50 }).map(() => ({
      animationDelay: `${Math.random() * 2}s`,
      animationDuration: `${1 + Math.random() * 1.5}s`,
    }));
    setBarStyles(styles);
  }, []);

  if (!barStyles) return null;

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

  return (
    <section id="music" className="relative w-full py-12 px-4 space-y-12 bg-background overflow-hidden">
      <Waveform />
      <ScrollReveal className="space-y-4 text-center relative z-10">
        <h2 className="font-headline text-3xl font-bold text-white">MUSIC & DISCOGRAPHY</h2>
        <p className="text-base text-foreground/70 leading-relaxed max-w-prose mx-auto">
          Explore the signature Afro-Electronic sound of Big Nyagz. Dive into the latest releases and discover the tracks making waves.
        </p>
      </ScrollReveal>
      
      <div className="space-y-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {allReleases.map((release, index) => (
                <ReleaseCard key={release.id} release={release} index={index} />
            ))}
        </div>
      </div>
    </section>
  );
}
