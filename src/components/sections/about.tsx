
'use client';

import Image from 'next/image';
import { placeholderImages } from '@/lib/placeholder-images';
import { ScrollReveal } from '../ui/scroll-reveal';
import { PERFORMANCE_HIGHLIGHTS } from '@/lib/performance';
import { Ticket } from 'lucide-react';
import { CollaboratorsMarquee } from '../ui/collaborators-marquee';
import { Blockquote } from '../ui/blockquote';
import { cn } from '@/lib/utils';
import React from 'react';

const biographyImages = placeholderImages.filter(p => p.id.startsWith('bio-gallery-'));
const portraitImage = placeholderImages.find(p => p.id === 'biography-portrait');

function GalleryMarquee() {
  const doubledImages = [...biographyImages, ...biographyImages];

  return (
    <div className="relative w-full h-48 overflow-hidden mask-image-lr">
      <div className="absolute top-0 left-0 w-max h-full flex animate-marquee">
        {doubledImages.map((image, index) => (
          <div key={index} className="relative w-32 h-48 mx-2 flex-shrink-0 rounded-lg overflow-hidden">
            <Image
              src={image.imageUrl}
              alt={image.description}
              fill
              className="object-cover"
              sizes="20vw"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

function PerformanceHighlights() {
    const [hoveredIndex, setHoveredIndex] = React.useState<number | null>(null);
  
    const onMouseMove = (e: React.MouseEvent<HTMLDivElement>, index: number) => {
      const card = e.currentTarget;
      const { left, top, width, height } = card.getBoundingClientRect();
      const x = (e.clientX - left) / width;
      const y = (e.clientY - top) / height;
      card.style.setProperty('--x', `${x * 100}%`);
      card.style.setProperty('--y', `${y * 100}%`);
    };
  
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {PERFORMANCE_HIGHLIGHTS.map((item, index) => (
          <ScrollReveal
            key={index}
            style={{ animationDelay: `${index * 100}ms` }}
            className="w-full"
          >
            <div
              className="relative group p-4 h-full rounded-2xl glass-card overflow-hidden"
              onMouseMove={(e) => onMouseMove(e, index)}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Holographic effect */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: `radial-gradient(400px circle at var(--x) var(--y), hsla(0,0%,100%,0.15), transparent 40%)`,
                }}
              />
              {/* Perforated edge effect */}
              <div 
                className="absolute left-0 top-0 bottom-0 w-16 bg-background/50"
                style={{
                  maskImage: 'radial-gradient(circle at 0 50%, transparent 8px, black 8.5px)',
                  maskSize: '1px 24px',
                }}
              />
  
              <div className="relative flex flex-col items-center justify-between h-full text-center pl-10">
                <div 
                  className={cn(
                    "relative w-20 h-20 mb-4 rounded-full flex items-center justify-center transition-all duration-300",
                    "bg-gradient-to-br from-white/10 to-white/0"
                  )}
                >
                  <div className="absolute inset-0 rounded-full border border-white/10" />
                  {/* Logo glow */}
                   <div 
                    className={cn(
                      "absolute inset-[-4px] rounded-full transition-opacity duration-300",
                      "bg-[var(--logo-color)] blur-lg",
                      hoveredIndex === index ? 'opacity-30' : 'opacity-0'
                    )}
                    style={{'--logo-color': item.color || 'hsl(var(--primary))'} as React.CSSProperties}
                  />
                  
                  {item.logoUrl ? (
                    <Image
                      src={item.logoUrl}
                      alt={`${item.title} logo`}
                      width={48}
                      height={48}
                      className="object-contain transition-transform duration-300 group-hover:scale-110 z-10"
                    />
                  ) : (
                    <Ticket className="w-8 h-8 text-primary/70 transition-transform duration-300 group-hover:scale-110 z-10" />
                  )}
                </div>
                
                <p className="text-sm font-semibold text-foreground/90 leading-snug flex-grow">
                  {item.title}
                </p>

                {/* Barcode effect */}
                 <div className="w-full h-8 mt-4 flex justify-between items-center opacity-40">
                    {[...Array(15)].map((_, i) => (
                        <div key={i} className="bg-white h-full" style={{width: `${Math.random() > 0.3 ? '2px' : '1px'}`}}/>
                    ))}
                </div>

              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    );
  }


export default function AboutSection() {
  return (
    <section id="about" className="relative w-full py-12 px-4 bg-background space-y-12">
      <GalleryMarquee />
      
      <div className="max-w-screen-xl mx-auto space-y-10">
        <ScrollReveal className="space-y-4 text-center">
            <h2 className="font-headline text-3xl font-bold text-white">BIOGRAPHY</h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 md:gap-12 items-center">
            <ScrollReveal className="md:col-span-2">
                {portraitImage && (
                    <div className="relative aspect-[3/4] rounded-lg overflow-hidden animate-border-glow">
                        <Image 
                            src={portraitImage.imageUrl}
                            alt={portraitImage.description}
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 80vw, 30vw"
                        />
                    </div>
                )}
            </ScrollReveal>
            <div className="md:col-span-3 space-y-6">
                <ScrollReveal>
                    <div className="text-base text-foreground/70 leading-relaxed space-y-4">
                        <p>
                            Kelvin Murage, professionally known as Big Nyagz, is an Afro-Electronic House DJ & Producer from Nairobi, Kenya. He is also the founder of Masshouse Events, a distinguished event curation brand known for its exceptional experiences.
                        </p>
                    </div>
                </ScrollReveal>
                <ScrollReveal style={{ animationDelay: '150ms' }}>
                     <Blockquote>
                       My mission is to amplify and celebrate African culture and its rich ethnic diversity through my unique sound.
                    </Blockquote>
                </ScrollReveal>
                 <ScrollReveal style={{ animationDelay: '300ms' }}>
                    <div className="text-base text-foreground/70 leading-relaxed space-y-4">
                        <p>
                           He has established himself as a prominent figure in the Afro-house scene, captivating audiences both locally and internationally with his dynamic performances.
                        </p>
                    </div>
                </ScrollReveal>
            </div>
        </div>
      </div>

      <div className="space-y-8 max-w-screen-xl mx-auto">
        <ScrollReveal>
            <h3 className="text-center font-headline text-xl font-semibold text-white mb-6">PERFORMANCE HIGHLIGHTS</h3>
        </ScrollReveal>
        <PerformanceHighlights />
      </div>

      <div className="space-y-8">
        <ScrollReveal>
            <h3 className="text-center font-headline text-xl font-semibold text-white mb-4">COLLABORATIONS & PARTNERS</h3>
        </ScrollReveal>
        <CollaboratorsMarquee />
      </div>

    </section>
  );
}
