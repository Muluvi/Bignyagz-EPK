'use client';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import { BIOGRAPHY } from '@/lib/data';
import { ScrollReveal } from '@/components/scroll-reveal';
import { cn } from '@/lib/utils';

const ParallaxImage = () => {
  const [offsetY, setOffsetY] = useState(0);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);

    const handleScroll = () => {
      const element = document.getElementById('biography');
      if (element) {
        const elementTop = element.getBoundingClientRect().top;
        const viewportHeight = window.innerHeight;
        if (elementTop < viewportHeight && elementTop > -element.clientHeight) {
            setOffsetY(window.pageYOffset - element.offsetTop);
        }
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!isClient) {
    // Render a static placeholder on the server to prevent hydration mismatch
    return (
        <div className="relative h-[500px] md:h-[70vh] overflow-hidden rounded-lg shadow-2xl">
            <Image
                src={BIOGRAPHY.artistImage.imageUrl}
                alt={BIOGRAPHY.artistImage.description}
                fill
                className="object-cover"
                data-ai-hint={BIOGRAPHY.artistImage.imageHint}
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
            />
      </div>
    );
  }

  return (
    <div className="relative h-[500px] md:h-[70vh] overflow-hidden rounded-lg shadow-2xl">
      <Image
        src={BIOGRAPHY.artistImage.imageUrl}
        alt={BIOGRAPHY.artistImage.description}
        fill
        className="object-cover transition-transform duration-300 ease-out"
        style={{ transform: `scale(1.2) translateY(${offsetY * 0.15}px)` }}
        data-ai-hint={BIOGRAPHY.artistImage.imageHint}
        priority
        sizes="(max-width: 768px) 100vw, 50vw"
      />
    </div>
  );
};


export default function BiographySection() {
  return (
    <section id="biography" className="py-20 md:py-32 bg-card/30 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          <ScrollReveal className="md:order-2" threshold={0.3}>
            <ParallaxImage />
          </ScrollReveal>
          <div className="md:order-1">
            <ScrollReveal threshold={0.3}>
                <h2 className="font-headline text-4xl md:text-5xl uppercase animated-gradient-text bg-clip-text text-transparent mb-6">
                About Big Nyagz
                </h2>
            </ScrollReveal>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
                {BIOGRAPHY.paragraphs.map((p, i) => (
                    <ScrollReveal key={i} delay={100 + i * 100} threshold={0.3}>
                        <p>{p}</p>
                    </ScrollReveal>
                ))}
            </div>
            <ScrollReveal delay={400} threshold={0.3}>
                <blockquote className="mt-8 p-6 italic text-lg lg:text-xl relative animated-gradient-border bg-background/50 rounded-lg transform -rotate-2">
                  <span className="animated-gradient-text bg-clip-text text-transparent">
                    “{BIOGRAPHY.pullQuote}”
                  </span>
                </blockquote>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
