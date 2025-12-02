
'use client';

import Image from 'next/image';
import { placeholderImages } from '@/lib/placeholder-images';
import { ScrollReveal } from '../ui/scroll-reveal';
import { PERFORMANCE_HIGHLIGHTS } from '@/lib/performance';
import { CollaboratorsMarquee } from '../ui/collaborators-marquee';
import { Blockquote } from '../ui/blockquote';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';
import Autoplay from 'embla-carousel-autoplay';
import { useRef, useState, useEffect } from 'react';
import { TiltCard } from '../ui/tilt-card';
import { cn } from '@/lib/utils';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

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
  const [animationStyles, setAnimationStyles] = useState<React.CSSProperties[]>([]);

  useEffect(() => {
    setAnimationStyles(
      PERFORMANCE_HIGHLIGHTS.map(() => ({
        animationDelay: `${Math.random() * 3}s`,
        animationDuration: `${2 + Math.random() * 2}s`,
      }))
    );
  }, []);

  return (
    <div className="relative w-full overflow-x-auto mask-image-lr group py-4">
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
        {PERFORMANCE_HIGHLIGHTS.map((item, index) => (
           <TooltipProvider key={`${item.title}-${index}`} delayDuration={100}>
            <Tooltip>
              <TooltipTrigger asChild>
                <div className="flex flex-col items-center justify-center gap-2 mx-8 flex-shrink-0 w-48 text-center group/item">
                  <div className="relative w-48 h-48 flex items-center justify-center">
                    <div
                      className="absolute inset-[-2px] rounded-full animate-logo-pulse border-2 border-primary/0 transition-all duration-300 group-hover/item:border-4"
                      style={{
                          background: `radial-gradient(circle at 50% 50%, ${item.color || 'hsl(var(--primary))'}99, transparent 70%)`,
                          filter: 'blur(15px)',
                          borderColor: `${item.color || 'hsl(var(--primary))'}33`,
                          ...(animationStyles[index] || {}),
                      }}
                    />
                    <Image
                      src={item.logoUrl!}
                      alt={`${item.title} logo`}
                      width={192}
                      height={192}
                      className="object-contain relative z-10 drop-shadow-[0_4px_8px_rgba(0,0,0,0.7)] transition-transform duration-300 group-hover/item:scale-110"
                    />
                  </div>
                  <p className="text-sm font-semibold text-center text-muted-foreground">{item.title}</p>
                </div>
              </TooltipTrigger>
              <TooltipContent className="bg-background/80 backdrop-blur-sm border-primary/20 text-foreground">
                <p>{item.title}</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        ))}
      </div>
    </div>
  );
}


export default function AboutSection() {
  return (
    <section id="about" className="relative w-full py-12 bg-background space-y-12">
      <div className="px-4">
        <GalleryMarquee />
      </div>
      
      <div className="max-w-screen-xl mx-auto space-y-10 px-4">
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
                            Kelvin Murage, professionally known as Big Nyagz, is an Afro-Electronic House DJ &amp; Producer from Nairobi, Kenya. He is also the founder of Masshouse Events, a distinguished event curation brand known for its exceptional experiences.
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

      <div className="w-full space-y-8">
        <ScrollReveal>
            <h3 className="text-center font-headline text-xl font-semibold text-white mb-6">PERFORMANCE HIGHLIGHTS</h3>
        </ScrollReveal>
        <PerformanceHighlights />
      </div>

      <div className="space-y-8">
        <ScrollReveal className="px-4">
          <h3 className="text-center font-headline text-xl font-semibold text-white mb-4">COLLABORATIONS &amp; PARTNERS</h3>
        </ScrollReveal>
        <CollaboratorsMarquee />
      </div>

    </section>
  );
}
