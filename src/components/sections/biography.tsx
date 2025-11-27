'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { placeholderImages } from '@/lib/placeholder-images';
import { ScrollReveal } from '@/components/scroll-reveal';
import { Blockquote } from '@/components/ui/blockquote';
import { cn } from '@/lib/utils';

function ParallaxImage() {
  const [offsetY, setOffsetY] = useState(0);
  const image = placeholderImages.find(img => img.id === 'biography-portrait');
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (ref.current) {
        const elementTop = ref.current.getBoundingClientRect().top;
        const scrollPosition = window.pageYOffset;
        const newOffset = (scrollPosition + elementTop) * 0.2; 
        setOffsetY(newOffset);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!image) return null;

  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden">
      <Image
        src={image.imageUrl}
        alt={image.description}
        fill
        className="object-cover object-top"
        sizes="50vw"
        style={{ transform: `translateY(${offsetY * 0.8}px)` }}
        priority
      />
    </div>
  );
}

export default function BiographySection() {
  return (
    <section id="biography" className="relative bg-background text-foreground overflow-hidden">
      <div className="grid md:grid-cols-2 min-h-screen">
        <div className="relative h-[50vh] md:h-auto">
          <ParallaxImage />
        </div>
        <div className="relative flex items-center py-20 md:py-32">
          <div 
            className="absolute inset-0 md:-left-1/2 bg-background/80 backdrop-blur-lg"
            style={{
                background: 'radial-gradient(circle at left center, hsl(var(--background) / 0.8) 50%, transparent 100%)'
            }}
           />
          <div className="relative container mx-auto px-4 md:px-12">
            <ScrollReveal>
              <h2 className="text-4xl md:text-5xl font-headline font-bold text-white mb-8">
                Biography
              </h2>
            </ScrollReveal>

            <div className="space-y-6 text-lg text-foreground/80 max-w-prose" style={{ lineHeight: 1.9, letterSpacing: '0.02em' }}>
              <ScrollReveal delay={150}>
                <p>
                  From the heart of Nairobi's vibrant music scene emerges Big Nyagz, an Afro-Electronic House pioneer whose soundscapes bridge continents. His journey began in the underground clubs of the capital, where the fusion of traditional African rhythms and modern electronic beats sparked a sonic revolution. Big Nyagz has since carved a unique niche, becoming a storyteller who uses decks and drum machines to narrate tales of a modern, pulsating Africa.
                </p>
              </ScrollReveal>
              <ScrollReveal delay={300}>
                <p>
                  As a producer, his signature style is a complex blend of deep, soulful house and the raw energy of African percussion. As a DJ, his sets are legendary—a pilgrimage into sound that commands dance floors from intimate gatherings to festival main stages.
                </p>
              </ScrollReveal>
            </div>
            
            <ScrollReveal delay={450}>
                <Blockquote className="my-12 md:my-20">
                    <p className="text-2xl md:text-3xl font-headline italic animate-gradient-text bg-clip-text text-transparent bg-gradient-to-r from-primary via-accent to-primary">
                        Euphoric peaks and intense rhythms woven into a captivating sonic tapestry.
                    </p>
                </Blockquote>
            </ScrollReveal>
            
            <div className="space-y-6 text-lg text-foreground/80 max-w-prose" style={{ lineHeight: 1.9, letterSpacing: '0.02em' }}>
                <ScrollReveal delay={600}>
                    <h3 className="text-2xl font-headline text-white mb-4">Curator and Visionary</h3>
                    <p>
                        Beyond his personal artistry, Big Nyagz is a central figure in East Africa's electronic music community. As the Head of Events for the influential Masshouse collective, he has been instrumental in curating experiences that have put Nairobi on the global dance map, bringing international icons like Themba and Oscar Mbo to the city while championing local talent.
                    </p>
                </ScrollReveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
