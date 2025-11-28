'use client';

import { ScrollReveal } from '@/components/ui/scroll-reveal';
import { SpotifyCard } from '../ui/stats/spotify-card';
import { ShazamCard } from '../ui/stats/shazam-card';
import { TiktokCard } from '../ui/stats/tiktok-card';
import { AppleMusicCard } from '../ui/stats/apple-music-card';
import { RadioCard } from '../ui/stats/radio-card';
import { SoundcloudCard } from '../ui/stats/soundcloud-card';
import { MixcloudCard } from '../ui/stats/mixcloud-card';
import { TwitterCard } from '../ui/stats/twitter-card';

const AnimatedUnderline = () => (
    <svg className="w-48 h-2 mt-2" viewBox="0 0 200 8" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4 4 C 50 8, 150 -2, 196 4" stroke="url(#line-gradient)" strokeWidth="4" strokeLinecap="round" className="path-animation" />
        <defs>
            <linearGradient id="line-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="hsl(var(--primary))" />
                <stop offset="100%" stopColor="hsl(var(--accent))" />
            </linearGradient>
        </defs>
        <style jsx>{`
            .path-animation {
                stroke-dasharray: 200;
                stroke-dashoffset: 200;
                animation: draw-line 1.5s 0.5s ease-out forwards;
            }
            @keyframes draw-line {
                to {
                    stroke-dashoffset: 0;
                }
            }
        `}</style>
    </svg>
);


export default function StatsSection() {
    return (
      <section id="impact" className="w-full py-16 px-4 space-y-8 bg-black/50 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/70 z-0" />
        <div className="absolute inset-0 z-[-1] parallax-bg" style={{
          backgroundImage: `
            radial-gradient(circle at 10% 20%, hsl(var(--primary) / 0.1), transparent 30%),
            radial-gradient(circle at 90% 80%, hsl(var(--accent) / 0.1), transparent 30%)
          `
        }}/>
        <div className="relative z-10 space-y-12">
            <ScrollReveal className="space-y-2 text-center flex flex-col items-center">
                <h2 className="text-3xl md:text-4xl font-bold text-white text-gradient">
                    Impact & Reach
                </h2>
                <p className="text-lg text-foreground/60 max-w-prose">
                    Global Streaming & Engagement Metrics
                </p>
                <AnimatedUnderline />
            </ScrollReveal>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 md:gap-6">
                <ScrollReveal style={{ animationDelay: '150ms' }} className="md:col-span-2 lg:col-span-3">
                    <SpotifyCard />
                </ScrollReveal>

                <ScrollReveal style={{ animationDelay: '300ms' }} className="md:col-span-2 lg:col-span-2">
                    <ShazamCard />
                </ScrollReveal>

                <ScrollReveal style={{ animationDelay: '450ms' }} className="lg:row-span-2">
                    <TiktokCard />
                </ScrollReveal>
                
                <ScrollReveal style={{ animationDelay: '600ms' }}>
                    <AppleMusicCard />
                </ScrollReveal>

                <ScrollReveal style={{ animationDelay: '750ms' }}>
                    <RadioCard />
                </ScrollReveal>
                
                <ScrollReveal style={{ animationDelay: '900ms' }}>
                    <SoundcloudCard />
                </ScrollReveal>

                <ScrollReveal style={{ animationDelay: '1050ms' }}>
                   <MixcloudCard />
                </ScrollReveal>
                 <ScrollReveal style={{ animationDelay: '1200ms' }}>
                   <TwitterCard />
                </ScrollReveal>
            </div>
        </div>
      </section>
    );
  }
  
  