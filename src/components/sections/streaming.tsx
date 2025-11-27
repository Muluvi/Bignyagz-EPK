
'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { PLAYLISTS } from '@/lib/data';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { SpotifyIcon } from '@/components/icons';
import { ScrollReveal } from '../scroll-reveal';
import { cn } from '@/lib/utils';
import Image from 'next/image';

const useInView = (ref: React.RefObject<Element>, options?: IntersectionObserverInit) => {
    const [isInView, setIsInView] = useState(false);

    useEffect(() => {
        const currentRef = ref.current;
        if (!currentRef) return;

        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setIsInView(true);
                observer.unobserve(currentRef);
            }
        }, options);

        observer.observe(currentRef);

        return () => {
            observer.unobserve(currentRef);
        };
    }, [ref, options]);

    return isInView;
};

const AnimatedCounter = ({ to, duration = 2000 }: { to: number; duration?: number }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLParagraphElement>(null);
  const isInView = useInView(ref, { once: true, rootMargin: "-100px" });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const startTime = Date.now();
      const easeOutQuad = (t: number) => t * (2 - t);

      const frame = () => {
        const now = Date.now();
        const time = Math.min(1, (now - startTime) / duration);
        const progress = easeOutQuad(time);
        const current = Math.floor(progress * (to - start) + start);
        setCount(current);

        if (time < 1) {
          requestAnimationFrame(frame);
        }
      };
      
      const animationFrameId = requestAnimationFrame(frame);

      return () => {
        cancelAnimationFrame(animationFrameId);
      }
    }
  }, [isInView, to, duration]);

  const formatValue = (value: number) => {
    if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M+`;
    if (value >= 1000) return `${Math.floor(value / 1000)}K+`;
    return `${value}+`;
  };

  return (
    <p ref={ref} className="font-headline text-5xl md:text-6xl stat-value mb-2">
      {formatValue(count)}
    </p>
  );
};


const platformLogos = [
  { name: 'Spotify', logo: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1763590551/Spotify_Logo_1_p4fn08.png' },
  { name: 'Apple Music', logo: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1763659220/Apple_Music_logo_cpiwz7.svg' },
  { name: 'SoundCloud', logo: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1763590425/SoundCloud_Logo_1_lp0obl.png' },
  { name: 'YouTube', logo: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1763590521/YouTube_Logo_7_thummi.png' },
];

export default function StreamingSection() {
  const stats = [
    { label: 'Monthly Listeners', value: 250000 },
    { label: 'Total Streams', value: 10000000 },
    { label: 'Playlist Features', value: 50 },
  ];

  return (
    <section id="streaming" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <h2 className="font-headline text-4xl md:text-5xl uppercase text-center mb-12">
            Streaming Presence
          </h2>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-8 mb-20 text-center">
          {stats.map((stat, index) => (
            <ScrollReveal key={stat.label} delay={index * 150}>
              <div className="p-6">
                <AnimatedCounter to={stat.value} />
                <p className="text-muted-foreground uppercase tracking-widest">{stat.label}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={300}>
          <h3 className="text-2xl font-bold text-center mb-8">Featured On</h3>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto perspective-1000">
          {PLAYLISTS.map((playlist, index) => (
            <ScrollReveal key={playlist.name} delay={400 + index * 100}>
              <Link href={playlist.url} target="_blank" rel="noopener noreferrer">
                <Card className="group h-full bg-card/50 backdrop-blur-sm border border-border/20 rounded-xl overflow-hidden transition-all duration-500 transform-style-3d hover:shadow-2xl hover:shadow-primary/20 hover:scale-105 hover:[transform:rotateY(-15deg)_rotateX(5deg)]">
                  <div className="relative aspect-square w-full">
                    <Image
                      src={playlist.coverArt}
                      alt={`Cover art for ${playlist.name}`}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                  </div>
                  <CardContent className="p-4 absolute bottom-0 left-0 right-0 text-white">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-bold text-lg">{playlist.name}</p>
                        <p className="text-sm text-white/70">{playlist.platform}</p>
                      </div>
                      <SpotifyIcon className="h-8 w-8 text-white/80" />
                    </div>
                     <Button variant="secondary" className="w-full mt-4 bg-white/10 text-white hover:bg-white/20">Listen Now</Button>
                  </CardContent>
                   <div className="absolute inset-0 w-full h-full animate-pulse-glow opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{'--primary': '87 91% 65%'}} />
                </Card>
              </Link>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={600} className="mt-20">
            <div className="flex justify-center items-center flex-wrap gap-8 md:gap-12">
                {platformLogos.map((platform) => (
                    <a key={platform.name} href="#" target="_blank" rel="noopener noreferrer" className="relative h-10 w-32 grayscale hover:grayscale-0 transition-all duration-300 hover:scale-110" aria-label={platform.name}>
                        <Image src={platform.logo} alt={`${platform.name} logo`} fill className="object-contain" />
                    </a>
                ))}
            </div>
        </ScrollReveal>

      </div>
    </section>
  );
}
