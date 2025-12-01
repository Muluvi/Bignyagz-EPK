
'use client';

import { Button } from '@/components/ui/button';
import { PLATFORMS } from '@/lib/platforms';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import { ScrollReveal } from '../ui/scroll-reveal';

export default function ListenSection() {
  const streamingPlatforms = PLATFORMS.filter(p => p.type === 'streaming');

  return (
    <section id="listen" className="w-full py-16 px-4 space-y-12">
      <ScrollReveal className="space-y-4 text-center">
        <h2 className="font-headline text-3xl font-bold text-gradient">Listen to Big Nyagz</h2>
        <p className="text-base text-foreground/60 leading-relaxed max-w-prose mx-auto">
          Stream Now
        </p>
      </ScrollReveal>

      <div className="space-y-3">
        {streamingPlatforms.map((platform, index) => (
          <ScrollReveal key={platform.name} style={{ animationDelay: `${index * 100}ms` }}>
            <Button
              asChild
              className={cn(
                "w-full h-16 rounded-full text-white/90 font-bold text-base transition-all duration-300 transform active:scale-[0.98]",
                "relative overflow-hidden animate-border-glow"
              )}
              style={{ '--accent-color': platform.color } as React.CSSProperties}
            >
              <a href={platform.link} target="_blank" rel="noopener noreferrer">
                <div 
                    className="absolute inset-0 animate-shimmer"
                    style={{ background: `linear-gradient(110deg, transparent 20%, ${platform.color}33 50%, transparent 80%)`, backgroundSize: '200% 100%'}}
                />
                <div className="relative flex items-center justify-between w-full px-4">
                    <div className="flex items-center gap-4">
                        <Image src={platform.logoUrl} alt={`${platform.name} logo`} width={32} height={32} className="object-contain"/>
                        <span>{platform.name}</span>
                    </div>
                    <span>Listen Now</span>
                </div>
              </a>
            </Button>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
