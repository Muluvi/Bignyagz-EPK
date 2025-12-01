
'use client';

import { JourneyCard } from '@/components/ui/stats/journey-card';
import { PLATFORMS } from '@/lib/platforms';
import { ScrollReveal } from '../ui/scroll-reveal';

export default function JourneySection() {
    const streamingPlatforms = PLATFORMS.filter(p => p.type === 'streaming');
  return (
    <section id="journey" className="w-full py-16 px-4 space-y-12">
      <ScrollReveal className="space-y-4 text-center">
        <h2 className="font-headline text-3xl font-bold text-gradient">Be Part of the Journey</h2>
        <p className="text-base text-foreground/60 leading-relaxed max-w-prose mx-auto">
            Stream the Sound Across Platforms
        </p>
      </ScrollReveal>

      <div className="grid grid-cols-2 gap-4">
        {streamingPlatforms.map((platform, index) => (
            <ScrollReveal key={platform.name} style={{ animationDelay: `${index * 100}ms`}}>
                <JourneyCard platform={platform} />
            </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
