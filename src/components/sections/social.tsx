
'use client';

import { PLATFORMS } from '@/lib/platforms';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import { ScrollReveal } from '../ui/scroll-reveal';
import { TiltCard } from '../ui/tilt-card';
import { useEffect, useState } from 'react';

function PlatformLogo({ platform, index }: { platform: any, index: number }) {
    const [style, setStyle] = useState({});

    useEffect(() => {
        setStyle({ animationDelay: `${index * 150}ms` });
    }, [index]);

    return (
        <a href={platform.link} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-4 group">
             <div
                className="w-40 h-40 md:w-48 md:h-48 rounded-full flex items-center justify-center transition-all duration-300 transform-gpu animate-icon-float"
                style={style}
            >
                <div className="relative w-full h-full flex items-center justify-center">
                    <div 
                        className="absolute inset-0 rounded-full opacity-40 animate-logo-pulse group-hover:opacity-60 transition-opacity" 
                        style={{ backgroundColor: platform.color, filter: `blur(24px)`}}
                    />
                    <div 
                        className="absolute inset-0 rounded-full" 
                        style={{ background: `radial-gradient(circle, ${platform.color}22, transparent 60%)` }}
                    />
                    <Image 
                        src={platform.logoUrl} 
                        alt={`${platform.name} logo`} 
                        width={platform.name === 'YouTube' ? 100 : 72} 
                        height={72} 
                        className="object-contain relative z-10 drop-shadow-lg transition-transform duration-300 group-hover:scale-110"
                    />
                </div>
            </div>
            <div className="text-center">
                <p className="font-bold text-lg text-white font-headline">{platform.name}</p>
                <p className="text-sm text-primary group-hover:underline">{platform.handle || 'View Profile'}</p>
            </div>
        </a>
    );
}

export default function SocialSection() {
    const socialPlatforms = PLATFORMS.filter(p => p.link);
    
  return (
    <section id="connect" className="w-full py-16 space-y-12 overflow-hidden">
      <ScrollReveal className="space-y-4 text-center px-4">
        <h2 className="font-headline text-3xl font-bold text-gradient">Connect & Listen</h2>
        <p className="text-base text-foreground/60 leading-relaxed max-w-prose mx-auto">
          Follow the journey and stream the sound on your favorite platforms.
        </p>
      </ScrollReveal>

      <div className="relative w-full">
        <div className="flex gap-12 md:gap-16 px-8 snap-x snap-mandatory overflow-x-auto pb-8 mask-image-lr">
          {socialPlatforms.map((platform, index) => (
            <ScrollReveal
              key={platform.name}
              className="snap-center flex-shrink-0"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <PlatformLogo platform={platform} index={index} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
