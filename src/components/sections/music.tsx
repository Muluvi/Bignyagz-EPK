
'use client';

import Image from 'next/image';
import { RELEASES } from '@/lib/releases';
import { MUSIC_PLATFORM_LINKS } from '@/lib/data';
import { PERFORMANCE_HIGHLIGHTS } from '@/lib/performance';
import { ScrollReveal } from '../ui/scroll-reveal';
import { Button } from '../ui/button';
import { useEffect, useState } from 'react';

function ReleaseCard({ release, index }: { release: (typeof RELEASES)[0], index: number }) {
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
          sizes="(max-width: 768px) 90vw, 45vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
      </div>
      <div className="p-4 space-y-4">
        <div>
          <h3 className="font-headline text-lg font-bold text-white">{release.title}</h3>
          <p className="text-sm text-muted-foreground">{release.artist}</p>
          <p className="text-xs text-primary/80 mt-1">{release.releaseDate}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {MUSIC_PLATFORM_LINKS.map(platform => (
            <Button
              key={platform.name}
              size="sm"
              variant="outline"
              asChild
              className="bg-white/5 border-white/10 hover:bg-white/10"
            >
              <a href={platform.url} target="_blank" rel="noopener noreferrer">
                <Image src={platform.iconUrl} alt={platform.name} width={16} height={16} className="grayscale brightness-200 group-hover:grayscale-0 transition-all" />
                <span className="ml-2">{platform.name}</span>
              </a>
            </Button>
          ))}
        </div>
      </div>
    </ScrollReveal>
  );
}

function PerformanceBar({ item, index }: { item: (typeof PERFORMANCE_HIGHLIGHTS)[0], index: number }) {
  const [isAnimated, setIsAnimated] = useState(false);

  return (
    <ScrollReveal 
        className="space-y-1"
        style={{ animationDelay: `${index * 75}ms` }}
        onViewportEnter={() => setIsAnimated(true)}
    >
      <div className="flex justify-between items-baseline">
        <h4 className="text-sm font-medium text-foreground/90 truncate pr-4">{item.title}</h4>
        <p className="text-xs font-mono text-primary">{item.performanceIndex}%</p>
      </div>
      <div className="w-full h-2 rounded-full bg-card overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-primary to-accent transition-all duration-1000 ease-out"
          style={{ width: isAnimated ? `${item.performanceIndex}%` : '0%' }}
        />
      </div>
    </ScrollReveal>
  );
}

function Waveform() {
  const [barStyles, setBarStyles] = useState<React.CSSProperties[]>([]);

  useEffect(() => {
    const styles = Array.from({ length: 50 }).map(() => ({
      animationDelay: `${Math.random() * 2}s`,
      animationDuration: `${1 + Math.random() * 1.5}s`,
    }));
    setBarStyles(styles);
  }, []);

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
  return (
    <section id="music" className="relative w-full py-16 px-4 space-y-16 bg-background overflow-hidden">
      <Waveform />
      <ScrollReveal className="space-y-4 text-center relative z-10">
        <h2 className="font-headline text-3xl font-bold text-white">MUSIC & DISCOGRAPHY</h2>
        <p className="text-base text-foreground/70 leading-relaxed max-w-prose mx-auto">
          Explore the signature Afro-Electronic sound of Big Nyagz. Dive into the latest releases and discover the tracks making waves.
        </p>
      </ScrollReveal>
      
      <div className="space-y-8 relative z-10">
        {RELEASES.map((release, index) => (
          <ReleaseCard key={release.id} release={release} index={index} />
        ))}
      </div>

      <div className="space-y-8 relative z-10">
        <ScrollReveal>
          <h3 className="text-center font-headline text-xl font-semibold text-white">PERFORMANCE HIGHLIGHTS</h3>
          <p className="text-center text-sm text-muted-foreground mt-2">Fan favorites from live sets and mixes.</p>
        </ScrollReveal>
        <div className="space-y-4 glass-card p-6 rounded-xl">
          {PERFORMANCE_HIGHLIGHTS.map((item, index) => (
            <PerformanceBar key={index} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
