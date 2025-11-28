
'use client';

import Image from 'next/image';
import { RELEASES, STREAMING_PLATFORMS, type Release } from '@/lib/releases';
import { PERFORMANCE_HIGHLIGHTS } from '@/lib/performance';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { SoundcloudWave } from '../icons';
import { ScrollReveal } from '../ui/scroll-reveal';
import { Progress } from '@/components/ui/progress';

function ReleaseCard({ release, isFeatured }: { release: Release; isFeatured?: boolean }) {
  return (
    <div
      className={cn(
        "group relative flex-shrink-0 snap-center overflow-hidden rounded-lg shadow-xl transition-all duration-300",
        isFeatured ? "w-80 h-80 md:w-[400px] md:h-[400px]" : "w-72 h-72 md:w-80 md:h-80"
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
        "absolute inset-0 p-4 md:p-6 flex flex-col justify-end transition-all duration-500 transform-gpu",
        "opacity-0 group-hover:opacity-100 translate-y-8 group-hover:translate-y-0"
      )}>
        <h3 className="text-lg md:text-xl font-bold text-white drop-shadow-lg">{release.title}</h3>
        {release.artist && <p className="text-sm md:text-base italic text-white/90 drop-shadow-md">{release.artist}</p>}
        <p className="mt-2 text-xs uppercase tracking-widest text-white/80">{release.releaseDate}</p>
      </div>
      <Badge
        className={cn("absolute top-3 right-3 md:top-4 md:right-4 text-xs font-bold",
          release.status === 'Released' && 'bg-green-500/80 text-white border-green-400',
          release.status === 'Upcoming' && 'bg-amber-500/80 text-white border-amber-400',
          release.status === 'In Production' && 'bg-blue-500/80 text-white border-blue-400'
        )}
      >
        {release.status}
      </Badge>
      {isFeatured && <div className="absolute inset-0 rounded-lg artwork-breathing-glow" style={{ borderColor: 'hsl(var(--primary))', borderWidth: '3px' }} />}
    </div>
  );
}

function FeaturedTrackSpotlight() {
  const featuredRelease = RELEASES.find(r => r.featured);
  if (!featuredRelease) return null;

  return (
    <div className="grid md:grid-cols-10 gap-8 md:gap-12 items-center">
      <ScrollReveal className="md:col-span-6 w-full aspect-square relative overflow-hidden rounded-2xl">
        <Image
          src={featuredRelease.artwork}
          alt={`Album art for ${featuredRelease.title}`}
          fill
          className="object-cover artwork-breathing-glow"
          sizes="(max-width: 768px) 100vw, 60vw"
        />
      </ScrollReveal>
      <ScrollReveal className="md:col-span-4 p-6 md:p-8 rounded-2xl bg-card/40 backdrop-blur-xl border border-white/10 shadow-2xl" style={{ animationDelay: '200ms' }}>
        <h3 className="text-3xl md:text-4xl font-headline font-bold">{featuredRelease.title}</h3>
        <p className="text-xl md:text-2xl font-light text-foreground/80 italic mt-1">{featuredRelease.artist}</p>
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
                "w-full max-w-[200px] flex items-center justify-center gap-3 px-4 py-3 rounded-lg text-base md:text-lg font-semibold transition-all duration-300 ease-in-out transform hover:scale-105",
                className
              )}
            >
              <Icon className="h-5 w-5 md:h-6 md:w-6" />
              <span>{name}</span>
            </a>
          ))}
        </div>

        <div className="flex items-center justify-center gap-1 h-16 mt-8">
            <SoundcloudWave className="w-full h-full text-primary/70" />
        </div>
      </ScrollReveal>
    </div>
  );
}

function TrackPerformanceCard({ track }: { track: (typeof PERFORMANCE_HIGHLIGHTS)[0] }) {
    return (
        <div className="glass-card p-4 md:p-6 rounded-lg">
            <div className="flex justify-between items-start mb-2">
                <div className="truncate pr-4">
                    <p className="font-semibold text-white truncate text-base md:text-lg">{track.title}</p>
                    {track.artists && <p className="text-xs md:text-sm text-muted-foreground truncate">{track.artists}</p>}
                </div>
                <p className="text-xl md:text-2xl font-bold text-primary flex-shrink-0">{track.performanceIndex}%</p>
            </div>
            <Progress value={track.performanceIndex} className="h-2 mt-4" />
        </div>
    );
}

export default function ReleasesSection() {
  const featuredRelease = RELEASES.find(r => r.featured);
  const otherReleases = RELEASES.filter(r => r.id !== featuredRelease?.id);

  return (
    <section 
      id="releases" 
      className="py-16 sm:py-24 bg-background/80"
    >
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <h2 className="section-header-underline text-4xl md:text-5xl font-headline text-center font-bold text-white mb-12 md:mb-20">
            Music &amp; Performance
          </h2>
        </ScrollReveal>

        {featuredRelease && <FeaturedTrackSpotlight />}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-16 md:mt-24">
            <ScrollReveal className="lg:col-span-2">
                <h3 className="text-2xl md:text-3xl font-headline font-semibold text-white mb-6">Discography</h3>
                <div className="flex snap-x snap-mandatory overflow-x-auto pb-8 gap-4 md:gap-8 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-primary/50">
                    {otherReleases.map(release => (
                    <ReleaseCard key={release.id} release={release} />
                    ))}
                </div>
            </ScrollReveal>

            <ScrollReveal className="lg:col-span-1" style={{ animationDelay: '200ms' }}>
                 <h3 className="text-2xl md:text-3xl font-headline font-semibold text-white mb-6">Track Highlights</h3>
                 <p className="text-muted-foreground mb-6 text-sm">
                    A weighted index of streams, saves, and audience retention.
                </p>
                 <div className="grid grid-cols-1 gap-4">
                    {PERFORMANCE_HIGHLIGHTS.slice(0, 5).map((track, index) => (
                        <ScrollReveal key={track.title} style={{ animationDelay: `${index * 100}ms` }}>
                            <TrackPerformanceCard track={track} />
                        </ScrollReveal>
                    ))}
                </div>
            </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
