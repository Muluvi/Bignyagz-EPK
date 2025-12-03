
'use client';

import { PLATFORMS } from '@/lib/platforms';
import { ScrollReveal } from '../ui/scroll-reveal';
import { PlatformCard } from '../ui/platform-card';
import { TiltCard } from '../ui/tilt-card';
import { AudienceList } from '../ui/audience-list';
import { Card } from '../ui/card';
import { Globe } from 'lucide-react';

export default function JourneySection() {
    const journeyPlatforms = PLATFORMS.filter(p => ['streaming', 'radio', 'video'].includes(p.type) && p.stats.length > 0);
    
  return (
    <section id="journey" className="w-full py-12 px-4 space-y-12">
      <ScrollReveal className="space-y-4 text-center">
        <h2 className="font-headline text-3xl font-bold text-gradient">Be Part of the Journey</h2>
        <p className="text-base text-foreground/60 leading-relaxed max-w-prose mx-auto">
            Growing Global Presence Across Platforms
        </p>
      </ScrollReveal>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {journeyPlatforms.map((platform, index) => (
                <ScrollReveal key={platform.name} style={{ animationDelay: `${index * 100}ms` }}>
                    <TiltCard className="w-full h-full">
                        <PlatformCard platform={platform} />
                    </TiltCard>
                </ScrollReveal>
            ))}
        </div>

        <ScrollReveal className="lg:col-span-1" style={{ animationDelay: '300ms' }}>
            <TiltCard className="w-full h-full">
                 <Card className="glass-card h-full p-6 flex flex-col">
                    <div className="flex items-center gap-3 mb-4">
                        <Globe className="w-6 h-6 text-primary" />
                        <h3 className="font-headline text-xl font-bold text-white">Global Audience</h3>
                    </div>
                    <p className="text-sm text-muted-foreground mb-6">Top listener locations by country.</p>
                    <div className="flex-grow flex flex-col justify-center">
                        <AudienceList />
                    </div>
                </Card>
            </TiltCard>
        </ScrollReveal>
      </div>
    </section>
  );
}
