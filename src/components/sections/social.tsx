
'use client';

import { PLATFORMS } from '@/lib/platforms';
import Image from 'next/image';
import { ScrollReveal } from '../ui/scroll-reveal';
import { AnimatedCounter } from '../ui/animated-counter';
import type { Platform, PlatformStat } from '@/lib/platforms';
import { useMemo } from 'react';
import { Progress } from '../ui/progress';
import { TiltCard } from '../ui/tilt-card';
import { Share2 } from 'lucide-react';

type StatWithProgress = PlatformStat & {
    progress: number;
    color?: string;
};

function PlatformCard({ platform, index, maxStats }: { platform: Platform, index: number, maxStats: Record<string, number> }) {
    
    const statsWithProgress: StatWithProgress[] = useMemo(() => {
        if (!platform.stats || platform.stats.length === 0) return [];
        
        return platform.stats.map(stat => {
            const maxValue = maxStats[stat.label] || 1;
            const progress = (Number(stat.value) / maxValue) * 100;
            return {
                ...stat,
                progress,
                color: platform.color,
            };
        });
    }, [platform.stats, maxStats, platform.color]);

    return (
        <ScrollReveal style={{ animationDelay: `${index * 100}ms`}}>
             <a
                href={platform.link}
                target="_blank"
                rel="noopener noreferrer"
                className="relative block w-full p-6 rounded-xl group transition-all duration-300 transform-gpu glass-card animate-border-glow"
                style={{'--platform-color': platform.color} as React.CSSProperties}
            >
                <div className="relative z-10 grid grid-cols-3 w-full items-center gap-4">
                    <div className="col-span-1 relative h-full flex items-center justify-center">
                        <TiltCard 
                            as="div" 
                            className="w-32 h-32 md:w-40 md:h-40 relative group/logo"
                        >
                            <div 
                                className="absolute inset-0 rounded-full opacity-50 group-hover/logo:opacity-100 transition-opacity duration-300 animate-logo-pulse" 
                                style={{ 
                                    backgroundColor: platform.color, 
                                    filter: `blur(25px)`
                                }}
                            />
                            <Image 
                                src={platform.logoUrl} 
                                alt={`${platform.name} logo`} 
                                fill
                                className="object-contain relative z-10 drop-shadow-lg transition-transform duration-300 p-4"
                            />
                        </TiltCard>
                    </div>
                    
                    <div className="col-span-2 flex flex-col gap-4">
                        <div>
                            <p className="font-bold text-xl text-white font-headline">{platform.name}</p>
                            <p className="text-sm text-primary/80 group-hover:underline">{platform.handle || 'View Profile'}</p>
                        </div>
                        
                        {statsWithProgress.length > 0 && (
                            <div className="flex flex-col gap-2 w-full">
                                {statsWithProgress.map((stat, statIndex) => stat.value && (
                                    <div key={statIndex} className="w-full">
                                        <div className="relative h-6 w-full">
                                            <Progress 
                                                value={stat.progress} 
                                                className="h-full bg-black/20"
                                                style={{ '--progress-color': stat.color } as React.CSSProperties}
                                            />
                                            <div className="absolute inset-0 flex items-center justify-between px-2">
                                                <p className="text-xs text-white/80 font-semibold uppercase tracking-wider">{stat.label}</p>
                                                <p className="text-sm font-bold text-white font-headline">
                                                    <AnimatedCounter from={0} to={Number(stat.value)} duration={2000} delay={300 + index * 100} />K
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </a>
        </ScrollReveal>
    );
}


export default function SocialSection() {
    const socialPlatforms = PLATFORMS.filter(p => p.link);
    
    const maxStats = useMemo(() => {
        const stats: Record<string, number> = {};
        socialPlatforms.forEach(p => {
            p.stats.forEach(s => {
                if (!stats[s.label] || Number(s.value) > stats[s.label]) {
                    stats[s.label] = Number(s.value);
                }
            });
        });
        return stats;
    }, [socialPlatforms]);

  return (
    <section id="connect" className="w-full py-16 space-y-12 overflow-hidden">
      <div className="max-w-screen-xl mx-auto px-4">
        <ScrollReveal className="space-y-4 text-center">
            <h2 className="font-headline text-3xl font-bold text-gradient flex items-center justify-center gap-3"><Share2 className="w-8 h-8" />Connect &amp; Listen</h2>
            <p className="text-base text-foreground/60 leading-relaxed max-w-prose mx-auto">
            Follow the journey and stream the sound on your favorite platforms.
            </p>
        </ScrollReveal>

        <div className="flex flex-col gap-4 mt-12">
          {socialPlatforms.map((platform, index) => (
            <PlatformCard
              key={platform.name}
              platform={platform}
              index={index}
              maxStats={maxStats}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
