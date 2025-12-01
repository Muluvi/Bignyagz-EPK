'use client';

import { PLATFORMS } from '@/lib/platforms';
import { ScrollReveal } from '../ui/scroll-reveal';
import { PlatformCard } from '../ui/platform-card';
import { TiltCard } from '../ui/tilt-card';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { cn } from '@/lib/utils';

export default function JourneySection() {
    const journeyPlatforms = PLATFORMS.filter(p => p.stats.length > 0);
    
  return (
    <section id="journey" className="w-full py-16 px-4 space-y-12">
      <ScrollReveal className="space-y-4 text-center">
        <h2 className="font-headline text-3xl font-bold text-gradient">Listen to Big Nyagz</h2>
        <p className="text-base text-foreground/60 leading-relaxed max-w-prose mx-auto">
            Stream Now & Be Part of the Journey
        </p>
      </ScrollReveal>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {journeyPlatforms.map((platform, index) => (
            <ScrollReveal key={platform.name} style={{ animationDelay: `${index * 100}ms`}}>
                <TiltCard className="w-full h-full">
                    <PlatformCard platform={platform} />
                </TiltCard>
            </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
