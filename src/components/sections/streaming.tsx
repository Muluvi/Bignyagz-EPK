
'use client';

import Image from 'next/image';
import { STREAMING_STATS, FEATURED_PLAYLISTS } from '@/lib/streaming';
import { ScrollReveal } from '../ui/scroll-reveal';
import { AnimatedCounter } from '../ui/animated-counter';
import { AudienceList } from '../ui/audience-list';
import type { SocialLink } from '@/lib/types';
import { cn } from '@/lib/utils';
import { MUSIC_PLATFORM_LINKS } from '@/lib/data';

function StatCard({
  stat,
}: {
  stat: (typeof STREAMING_STATS)[0];
}) {
  const { iconUrl, value, label } = stat;
  const numericValue = parseFloat(value.replace('K', 'e3').replace('M', 'e6'));

  return (
    <div
      className="relative w-full overflow-hidden rounded-lg p-4 md:p-6 glass-card"
    >
      <Image
        src={iconUrl}
        alt={`${label} logo`}
        width={80}
        height={80}
        className="absolute -top-2 -left-2 h-20 w-20 text-primary/10 opacity-10"
      />
      <div className="relative z-10 flex h-full flex-col justify-end">
        <span
          className="text-4xl md:text-5xl font-bold text-primary"
        >
          <AnimatedCounter from={0} to={numericValue} />
        </span>
        <p className="mt-1 text-xs md:text-sm font-medium text-foreground/70">{label}</p>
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
      className="group relative flex h-40 w-40 flex-shrink-0 items-center justify-center overflow-hidden rounded-lg glass-card p-2"
    >
      <Image
        src={playlist.artwork}
        alt={`Artwork for ${playlist.name}`}
        fill
        className="object-cover transition-transform duration-300 group-hover:scale-110"
        sizes="160px"
      />
      <div className="absolute inset-0 bg-black/40 transition-opacity group-hover:bg-black/60" />
      <p className="relative text-center text-sm font-bold text-white drop-shadow-md">{playlist.name}</p>
    </a>
  );
}


function PlaylistMarquee() {
  const marqueePlaylists = [...FEATURED_PLAYLISTS, ...FEATURED_PLAYLISTS, ...FEATURED_PLAYLISTS];
  return (
    <div className="relative w-full overflow-hidden">
      <div className="flex animate-marquee group-hover:pause-animation">
        {marqueePlaylists.map((playlist, index) => (
          <div key={`marquee-1-${index}`} className="mx-4">
            <PlaylistCard playlist={playlist} />
          </div>
        ))}
      </div>
      <div className="absolute top-0 flex animate-marquee-reverse group-hover:pause-animation">
        {marqueePlaylists.map((playlist, index) => (
          <div key={`marquee-2-${index}`} className="mx-4">
            <PlaylistCard playlist={playlist} />
          </div>
        ))}
      </div>
       <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background" />
    </div>
  );
}


export default function StreamingSection() {
  const platformLogos = [
    { name: 'Spotify', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/Spotify_logo_without_text.svg/2048px-Spotify_logo_without_text.svg.png'},
    { name: 'Apple Music', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Apple_Music_icon.svg/1024px-Apple_Music_icon.svg.png'},
    { name: 'SoundCloud', url: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1763657618/6862469207e5d6b29127bc31_791ac3ab0dddebdbe93c67a87e9cdd28_cloudmark-white-transparent_fs4zcw.png'},
    { name: 'YouTube', url: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1763590521/YouTube_Logo_7_thummi.png'},
  ];

  return (
    <section 
      id="figures" 
      className="py-16 sm:py-24 bg-background/90"
    >
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <h2 className="section-header-underline text-4xl md:text-5xl font-headline text-center font-bold text-white mb-12 md:mb-20">
            Digital Footprint
          </h2>
        </ScrollReveal>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12">
            <div className='lg:col-span-2'>
                <ScrollReveal>
                    <h3 className="text-2xl md:text-3xl font-headline font-semibold text-white mb-2">Key Metrics</h3>
                    <div className="text-muted-foreground mb-6 text-sm flex items-center gap-2 flex-wrap">
                      <span>A snapshot of Big Nyagz's reach across platforms like</span>
                      <div className="flex items-center gap-2">
                        {platformLogos.map(logo => (
                          <Image key={logo.name} src={logo.url} alt={`${logo.name} logo`} width={20} height={20} className="h-5 w-5 object-contain" />
                        ))}
                      </div>
                    </div>
                </ScrollReveal>
                <div className="grid grid-cols-1 gap-4 md:gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {STREAMING_STATS.map((stat, index) => (
                        <ScrollReveal 
                        key={stat.label}
                        style={{ animationDelay: `${index * 150}ms` }}
                        >
                        <StatCard stat={stat} />
                        </ScrollReveal>
                    ))}
                </div>
            </div>
            <div className="lg:col-span-1">
                 <ScrollReveal style={{ animationDelay: '300ms' }}>
                    <h3 className="text-2xl md:text-3xl font-headline font-semibold text-white mb-6">Global Audience</h3>
                    <div className="glass-card p-4 md:p-6 rounded-lg">
                        <p className="text-center text-muted-foreground mb-4 text-xs md:text-sm px-4">
                            Audience concentration by country, based on streaming and social media data.
                        </p>
                        <AudienceList />
                    </div>
                </ScrollReveal>
            </div>
        </div>

        <div className="mt-16 md:mt-24">
            <ScrollReveal>
                <h3 className="text-2xl md:text-3xl font-headline font-semibold text-white mb-6 text-center">Featured On</h3>
            </ScrollReveal>
            <ScrollReveal style={{ animationDelay: '200ms' }}>
                <PlaylistMarquee />
            </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
