'use client';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import { BIOGRAPHY } from '@/lib/data';
import { ScrollReveal } from '@/components/scroll-reveal';
import { cn } from '@/lib/utils';

const ParallaxImage = () => {
  const [offsetY, setOffsetY] = useState(0);
  const handleScroll = () => setOffsetY(window.pageYOffset);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative h-[500px] md:h-full overflow-hidden rounded-lg shadow-2xl">
      <Image
        src={BIOGRAPHY.artistImage.imageUrl}
        alt={BIOGRAPHY.artistImage.description}
        fill
        className="object-cover transition-transform duration-300 ease-out"
        style={{ transform: `scale(1.1) translateY(${offsetY * 0.1}px)` }}
        data-ai-hint={BIOGRAPHY.artistImage.imageHint}
        priority
      />
    </div>
  );
};


export default function BiographySection() {
  return (
    <section id="biography" className="py-20 md:py-32 bg-card/30">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          <ScrollReveal className="md:order-2">
            <ParallaxImage />
          </ScrollReveal>
          <div className="md:order-1">
            <ScrollReveal>
                <h2 className="font-headline text-4xl md:text-5xl uppercase animated-gradient-text bg-clip-text text-transparent mb-6">
                About Big Nyagz
                </h2>
            </ScrollReveal>
            <ScrollReveal delay={200}>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                  {BIOGRAPHY.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                  ))}
              </div>
            </ScrollReveal>
            <ScrollReveal delay={400}>
                <blockquote className="mt-8 border-l-4 border-accent pl-4 italic text-lg">
                {BIOGRAPHY.pullQuote}
                </blockquote>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
