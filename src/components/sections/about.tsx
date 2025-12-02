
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
  const allHighlights = PERFORMANCE_HIGHLIGHTS;
  const topRow = [...allHighlights.slice(0, Math.ceil(allHighlights.length / 2)), ...allHighlights.slice(0, Math.ceil(allHighlights.length / 2))];
  const bottomRow = [...allHighlights.slice(Math.ceil(allHighlights.length / 2)), ...allHighlights.slice(Math.ceil(allHighlights.length / 2))];


  const renderMarquee = (items: typeof PERFORMANCE_HIGHLIGHTS, reverse = false) => (
    <div className={cn("flex w-max", reverse ? "animate-marquee-reverse" : "animate-marquee")}>
      {items.map((item, index) => (
         <TooltipProvider key={index} delayDuration={100}>
            <Tooltip>
                <TooltipTrigger asChild>
                    <div
                        className="relative group mx-4 flex-shrink-0 w-48 h-24 rounded-2xl bg-card/90 border border-white/10 overflow-hidden p-4 flex items-center justify-center animate-border-glow"
                        style={{animationDelay: `${Math.random() * 5}s`, animationDuration: `${3 + Math.random() * 2}s`}}
                    >
                        <div 
                          className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-50"
                        />
                         <div
                            className="absolute inset-[-2px] rounded-full animate-logo-pulse"
                            style={{
                                background: `radial-gradient(circle at 50% 50%, ${item.color || 'hsl(var(--primary))'}44, transparent 70%)`,
                                filter: 'blur(16px)',
                                animationDelay: `${Math.random() * 2}s`
                            }}
                        />
                        <Image
                            src={item.logoUrl!}
                            alt={`${item.title} logo`}
                            width={120}
                            height={60}
                            className="object-contain relative z-10 drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]"
                        />
                    </div>
                </TooltipTrigger>
                <TooltipContent className="bg-background/80 backdrop-blur-sm border-primary/20 text-foreground">
                    <p>{item.title}</p>
                </TooltipContent>
            </Tooltip>
        </TooltipProvider>
      ))}
    </div>
  );

  return (
    <div className="relative w-full space-y-6 overflow-hidden mask-image-lr">
      {renderMarquee(topRow)}
      {renderMarquee(bottomRow, true)}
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
