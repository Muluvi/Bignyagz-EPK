'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { STREAMING_STATS, FEATURED_PLAYLISTS } from '@/lib/streaming';
import { cn } from '@/lib/utils';
import { ExternalLink } from 'lucide-react';
import { ScrollReveal } from '../ui/scroll-reveal';
import { AnimatedCounter } from '../ui/animated-counter';

function StatCard({
  stat,
}: {
  stat: (typeof STREAMING_STATS)[0];
}) {
  const { Icon, value, label } = stat;
  const numericValue = parseFloat(value.replace('K', 'e3').replace('M', 'e6'));

  return (
    <div
      className="relative w-full overflow-hidden rounded-lg border border-white/10 bg-card p-6 shadow-xl"
    >
      <Icon
        className="absolute -top-2 -left-2 h-20 w-20 text-primary/10"
      />
      <div className="relative z-10 flex h-full flex-col justify-end">
        <span
          className="text-5xl font-bold text-primary"
        >
          <AnimatedCounter from={0} to={numericValue} />
        </span>
        <p className="mt-1 text-sm font-medium text-foreground/70">{label}</p>
      </div>
    </div>
  );
}

function PlaylistCard({ playlist }: { playlist: (typeof FEATURED_PLAYLISTS)[0] }) {
  return (
    <a
      href={playlist.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative h-60 w-60 flex-shrink-0 overflow-hidden rounded-lg shadow-lg"
    >
      <Image
        src={playlist.artwork}
        alt={playlist.name}
        fill
        sizes="240px"
        className="object-cover transition-transform duration-300 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-black/20 transition-colors duration-300 group-hover:bg-black/50" />
      <div className="absolute inset-0 flex items-center justify-center">
        <Button
          variant="outline"
          className="translate-y-4 scale-90 rounded-full border-white/30 bg-black/40 text-white/80 opacity-0 backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100"
        >
          <ExternalLink className="mr-2 h-4 w-4" /> Listen
        </Button>
      </div>
      <div className="absolute bottom-0 w-full bg-black/50 p-3 backdrop-blur-sm">
        <p className="truncate font-semibold text-white">{playlist.name}</p>
      </div>
    </a>
  );
}

export default function StreamingSection() {
  return (
    <section 
      id="streaming" 
      className="py-24 sm:py-32 bg-background/90"
    >
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <h2 className="section-header-underline mb-20 text-center text-4xl font-bold text-white md:text-5xl">
            Streaming Presence
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-5">
          {STREAMING_STATS.map((stat, index) => (
            <ScrollReveal 
              key={stat.label}
              className="animate-reveal"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <StatCard stat={stat} />
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal className="mt-24">
          <h3 className="mb-8 text-center text-2xl font-semibold text-white">
            As Featured On
          </h3>
          <div className="relative mx-auto max-w-6xl">
            <div className="flex flex-wrap justify-center gap-8">
              {FEATURED_PLAYLISTS.map((playlist) => (
                <PlaylistCard key={playlist.name} playlist={playlist} />
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
