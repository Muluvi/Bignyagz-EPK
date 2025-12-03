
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
            <TiltCard
                className="w-full h-full"
                maxRotation={3}
                maxTranslate={2}
            >
                <a
                    href={platform.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                        "relative flex flex-col justify-between items-center w-full h-full p-6 rounded-xl overflow-hidden group transition-all duration-300 transform-gpu",
                    )}
                    style={{'--platform-color': platform.color} as React.CSSProperties}
                >
                    <div className="relative z-10 flex flex-col items-center text-center flex-grow justify-center">
                        <div
                            className="w-48 h-48 rounded-full flex items-center justify-center transition-all duration-300 transform-gpu"
                        >
                            <div className="relative w-full h-full flex items-center justify-center animate-icon-float" style={animationStyle}>
                                <div 
                                    className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-60 transition-opacity duration-300 animate-logo-pulse" 
                                    style={{ backgroundColor: platform.color, filter: `blur(40px)`}}
                                />
                                <Image 
                                    src={platform.logoUrl} 
                                    alt={`${platform.name} logo`} 
                                    width={platform.name === 'YouTube' ? 90 : 72} 
                                    height={72} 
                                    className="object-contain relative z-10 drop-shadow-lg transition-transform duration-300 group-hover:scale-110"
                                />
                            </div>
                        </div>

                        <p className="font-bold text-2xl text-white font-headline mt-4">{platform.name}</p>
                        <p className="text-sm text-primary/80 group-hover:underline">{platform.handle || 'View Profile'}</p>
                    </div>

                    <div className="relative z-10 w-full mt-6 space-y-4">
                        {hasStats && (
                            <div className="flex justify-around text-center w-full">
                                {platform.stats.map((stat, statIndex) => stat.value && (
                                    <div key={statIndex}>
                                        <p className="text-3xl font-bold text-white font-headline">
                                            <AnimatedCounter from={0} to={Number(stat.value)} duration={2000} delay={300 + index * 100} />K
                                        </p>
                                        <p className="text-xs text-muted-foreground uppercase tracking-wider">{stat.label}</p>
                                    </div>
                                ))}
                            </div>
                        )}
                         <Button variant="outline" className="w-full bg-transparent border-white/10 hover:bg-white/10 text-primary/80 group-hover:text-primary transition-colors">
                            Follow
                            <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
                        </Button>
                    </div>
                </a>
            </TiltCard>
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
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
