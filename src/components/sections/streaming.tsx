'use client';

import Image from 'next/image';
import { ScrollReveal } from '@/components/scroll-reveal';
import { Button } from '@/components/ui/button';
import { Marquee } from '@/components/ui/marquee';
import { AnimatedCounter } from '@/components/ui/animated-counter';
import { STREAMING_STATS, FEATURED_PLAYLISTS } from '@/lib/streaming';
import { cn } from '@/lib/utils';
import { ExternalLink } from 'lucide-react';

function StatCard({
  stat,
  index,
}: {
  stat: (typeof STREAMING_STATS)[0];
  index: number;
}) {
  const { Icon, value, label, gradient, iconColor } = stat;
  return (
    <ScrollReveal
      delay={index * 150}
      className="relative w-full overflow-hidden rounded-lg border border-white/10 bg-black/30 p-6 shadow-xl backdrop-blur-md"
      style={{
        aspectRatio: '300 / 185',
      }}
    >
      <div
        className="absolute inset-x-0 top-0 h-1/2 w-full opacity-30"
        style={{ background: gradient }}
      />

      <Icon
        className="absolute -top-2 -left-2 h-20 w-20 opacity-20"
        style={{ color: iconColor }}
      />
      <div className="relative z-10 flex h-full flex-col justify-end">
        <AnimatedCounter
          to={value}
          className="animate-gradient-text bg-clip-text text-6xl font-bold text-transparent"
          style={{ backgroundImage: gradient }}
        />
        <p className="mt-1 text-sm font-medium text-foreground/70">{label}</p>
      </div>
    </ScrollReveal>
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
      <div className="absolute top-0 z-10 h-1 w-full bg-green-500" />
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
      style={{ viewTimelineName: '--section-streaming' }}
    >
      <div className="container mx-auto px-4">
        <h2 className="section-header-underline mb-20 text-center text-4xl font-bold text-white md:text-5xl">
          Streaming Presence
        </h2>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {STREAMING_STATS.map((stat, index) => (
            <StatCard key={stat.label} stat={stat} index={index} />
          ))}
        </div>

        <div className="mt-24">
          <h3 className="mb-8 text-center text-2xl font-semibold text-white">
            As Featured On
          </h3>
          <div className="group/marquee relative w-full overflow-hidden">
            <Marquee pauseOnHover>
              {[...FEATURED_PLAYLISTS, ...FEATURED_PLAYLISTS].map((playlist, index) => (
                <PlaylistCard key={`${playlist.name}-${index}`} playlist={playlist} />
              ))}
            </Marquee>
            <div className="pointer-events-none absolute inset-y-0 left-0 w-1/6 bg-gradient-to-r from-background to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-1/6 bg-gradient-to-l from-background to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}
