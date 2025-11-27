'use client';

import Image from 'next/image';
import { ScrollReveal } from '@/components/scroll-reveal';
import { RELEASES, STREAMING_PLATFORMS, type Release } from '@/lib/releases';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { AnimatedWaveform } from '@/components/ui/animated-waveform';

function ReleaseCard({ release, isFeatured }: { release: Release; isFeatured?: boolean }) {
  return (
    <ScrollReveal
      delay={200}
      className={cn(
        "group relative flex-shrink-0 snap-center overflow-hidden rounded-lg shadow-xl transition-all duration-300",
        isFeatured ? "w-80 h-80 md:w-[400px] md:h-[400px] animate-breathing" : "w-72 h-72 md:w-80 md:h-80"
      )}
    >
      <Image
        src={release.artwork}
        alt={`Album art for ${release.title}`}
        fill
        className="object-cover"
        sizes={isFeatured ? "400px" : "320px"}
      />
      <div
        className="absolute inset-0 bg-black/20 backdrop-blur-0 group-hover:bg-black/50 group-hover:backdrop-blur-sm transition-all duration-300"
      />
      <div className={cn(
        "absolute inset-0 p-6 flex flex-col justify-end transition-all duration-500 transform-gpu",
        "opacity-0 group-hover:opacity-100 translate-y-8 group-hover:translate-y-0"
      )}>
        <h3 className="text-xl font-bold text-white drop-shadow-lg">{release.title}</h3>
        {release.artist && <p className="text-base italic text-white/90 drop-shadow-md">{release.artist}</p>}
        <p className="mt-2 text-xs uppercase tracking-widest text-white/80">{release.releaseDate}</p>
      </div>
      <Badge
        className={cn("absolute top-4 right-4 text-xs font-bold",
          release.status === 'Released' && 'bg-green-500/80 text-white border-green-400',
          release.status === 'Upcoming' && 'bg-amber-500/80 text-white border-amber-400',
          release.status === 'In Production' && 'bg-blue-500/80 text-white border-blue-400'
        )}
        style={{
            // @ts-ignore
           '--tw-shadow': `0 0 10px ${
                release.status === 'Released' ? 'rgba(74, 222, 128, 0.7)' :
                release.status === 'Upcoming' ? 'rgba(245, 158, 11, 0.7)' :
                'rgba(59, 130, 246, 0.7)'
            }`,
            boxShadow: 'var(--tw-shadow)'
        }}
      >
        {release.status}
      </Badge>
      {isFeatured && <div className="absolute inset-0 rounded-lg border-3 border-primary/80 animate-breathing" style={{ animationDuration: '3s', borderColor: 'hsl(var(--primary))', borderWidth: '3px' }} />}
    </ScrollReveal>
  );
}

function FeaturedTrackSpotlight() {
  const featuredRelease = RELEASES.find(r => r.featured);
  if (!featuredRelease) return null;

  return (
    <div className="grid md:grid-cols-10 gap-0 md:gap-12 items-center">
      <div className="md:col-span-6 w-full aspect-[4/5] md:aspect-square relative overflow-hidden rounded-2xl animate-artwork-glow">
        <Image
          src={featuredRelease.artwork}
          alt={`Album art for ${featuredRelease.title}`}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 60vw"
        />
      </div>
      <div className="md:col-span-4 mt-8 md:mt-0 p-8 rounded-2xl bg-card/40 backdrop-blur-xl border border-white/10 shadow-2xl">
        <h3 className="text-4xl font-headline font-bold">{featuredRelease.title}</h3>
        <p className="text-2xl font-light text-foreground/80 italic mt-1">{featuredRelease.artist}</p>
        <p className="text-sm uppercase tracking-widest text-muted-foreground mt-4">{featuredRelease.releaseDate}</p>

        <div className="mt-8 flex flex-col items-start gap-4">
          {STREAMING_PLATFORMS.map(({ name, Icon, url, className }) => (
            <a
              key={name}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Listen on ${name}`}
              className={cn(
                "w-full max-w-[200px] flex items-center justify-center gap-3 px-4 py-3 rounded-lg text-lg font-semibold transition-all duration-300 ease-in-out transform hover:scale-105",
                className
              )}
            >
              <Icon className="h-6 w-6" />
              <span>{name}</span>
            </a>
          ))}
        </div>

        <AnimatedWaveform className="mt-8" />
      </div>
    </div>
  );
}

export default function ReleasesSection() {
  const featuredRelease = RELEASES.find(r => r.featured);
  const otherReleases = RELEASES.filter(r => r.id !== featuredRelease?.id);

  return (
    <section 
      id="releases" 
      className="py-24 sm:py-32 bg-background/80"
      style={{ viewTimelineName: '--section-releases' }}
    >
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-headline text-center font-bold text-white mb-20 section-header-underline">
          Music & Releases
        </h2>

        {featuredRelease && <FeaturedTrackSpotlight />}

        <div className="mt-24">
          <div className="flex snap-x snap-mandatory overflow-x-auto pb-8 gap-8 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-primary/50">
            {otherReleases.map(release => (
              <ReleaseCard key={release.id} release={release} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
