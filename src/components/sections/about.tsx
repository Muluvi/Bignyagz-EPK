
'use client';

import Image from 'next/image';
import { placeholderImages } from '@/lib/placeholder-images';
import { ScrollReveal } from '../ui/scroll-reveal';
import { PERFORMANCE_HIGHLIGHTS } from '@/lib/performance';
import { Ticket } from 'lucide-react';
import { CollaboratorsMarquee } from '../ui/collaborators-marquee';
import { Blockquote } from '../ui/blockquote';
import { cn } from '@/lib/utils';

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
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {PERFORMANCE_HIGHLIGHTS.map((item, index) => (
        <ScrollReveal
          key={index}
          style={{ animationDelay: `${index * 100}ms` }}
          className="w-full"
        >
          <div className="glass-card p-4 rounded-lg h-full flex items-center group animate-border-glow">
             <div className={cn(
                "relative w-12 h-12 mr-4 flex-shrink-0 rounded-full flex items-center justify-center bg-black/20",
                "ring-1 ring-white/10 group-hover:ring-primary transition-all duration-300"
            )}>
                {item.logoUrl ? (
                    <div className="relative w-8 h-8">
                        <Image 
                            src={item.logoUrl}
                            alt={`${item.title} logo`}
                            fill
                            className="object-contain transition-transform duration-300 group-hover:scale-110"
                            style={{ filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.5))' }}
                        />
                    </div>
                ) : (
                    <Ticket className="w-6 h-6 text-primary/70 transition-transform duration-300 group-hover:scale-110" />
                )}
            </div>
            <p className="text-sm font-semibold text-foreground/80 leading-snug">
              {item.title}
            </p>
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
