
'use client';

import { PLATFORMS } from '@/lib/platforms';
import Image from 'next/image';
import { ScrollReveal } from '../ui/scroll-reveal';
import { TiltCard } from '../ui/tilt-card';
import { AnimatedCounter } from '../ui/animated-counter';
import { Button } from '../ui/button';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Platform } from '@/lib/platforms';
import { useState, useEffect } from 'react';


function PlatformCard({ platform, index }: { platform: Platform, index: number }) {
    const [animationStyle, setAnimationStyle] = useState<React.CSSProperties>({});
    
    useEffect(() => {
        setAnimationStyle({ animationDelay: `${index * 150}ms`});
    }, [index]);

    const hasStats = platform.stats && platform.stats.length > 0;
    
    return (
        <ScrollReveal style={{ animationDelay: `${index * 100}ms`}}>
             <a
                href={platform.link}
                target="_blank"
                rel="noopener noreferrer"
                className="relative block w-full p-4 rounded-xl group transition-all duration-300 transform-gpu glass-card animate-border-glow"
                style={{'--platform-color': platform.color} as React.CSSProperties}
            >
                <div className="relative z-10 flex w-full items-center gap-4">
                    {/* Left: Logo */}
                    <div className="relative w-16 h-16 flex items-center justify-center flex-shrink-0">
                         <div 
                            className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-75 transition-opacity duration-300 animate-logo-pulse" 
                            style={{ 
                                backgroundColor: platform.color, 
                                filter: `blur(20px)`
                            }}
                        />
                        <Image 
                            src={platform.logoUrl} 
                            alt={`${platform.name} logo`} 
                            width={48} 
                            height={48} 
                            className="object-contain relative z-10 drop-shadow-lg transition-transform duration-300 group-hover:scale-110"
                        />
                    </div>
                    
                    {/* Center: Platform Name */}
                    <div className="flex-grow">
                        <p className="font-bold text-lg text-white font-headline">{platform.name}</p>
                        <p className="text-sm text-primary/80 group-hover:underline">{platform.handle || 'View Profile'}</p>
                    </div>

                    {/* Right: Stats */}
                    {hasStats && (
                        <div className="flex items-center justify-end gap-6 text-right w-1/2">
                            {platform.stats.map((stat, statIndex) => stat.value && (
                                <div key={statIndex} className="w-24">
                                    <p className="text-2xl font-bold text-white font-headline">
                                        <AnimatedCounter from={0} to={Number(stat.value)} duration={2000} delay={300 + index * 100} />K
                                    </p>
                                    <p className="text-xs text-muted-foreground uppercase tracking-wider">{stat.label}</p>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </a>
        </ScrollReveal>
    );
}


export default function SocialSection() {
    const socialPlatforms = PLATFORMS.filter(p => p.link);
    
  return (
    <section id="connect" className="w-full py-16 space-y-12 overflow-hidden">
      <div className="max-w-screen-xl mx-auto px-4">
        <ScrollReveal className="space-y-4 text-center">
            <h2 className="font-headline text-3xl font-bold text-gradient">Connect & Listen</h2>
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
            />
          ))}
        </div>
      </div>
    </section>
  );
}
