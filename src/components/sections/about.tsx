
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
  const marqueeItems = [...PERFORMANCE_HIGHLIGHTS, ...PERFORMANCE_HIGHLIGHTS];

  useEffect(() => {
    setAnimationStyles(
      marqueeItems.map(() => ({
        animationDelay: `${Math.random() * 3}s`,
        animationDuration: `${2 + Math.random() * 2}s`,
      }))
    );
  }, []);

  return (
    <div className="relative w-full overflow-x-auto mask-image-lr group py-4">
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
        {marqueeItems.map((item, index) => (
           <TooltipProvider key={`${item.title}-${index}`} delayDuration={100}>
            <Tooltip>
              <TooltipTrigger asChild>
                <div className="flex flex-col items-center justify-center gap-2 mx-8 flex-shrink-0 w-48 text-center group/item">
                  <div className="relative w-48 h-48 flex items-center justify-center animate-icon-float" style={animationStyles[index] || {}}>
                    <div
                      className="absolute inset-[-2px] rounded-full animate-logo-pulse border-2 border-primary/0 transition-all duration-300 group-hover/item:border-4"
                      style={{
                          background: `radial-gradient(circle at 50% 50%, ${item.color || 'hsl(var(--primary))'}99, transparent 70%)`,
                          filter: 'blur(15px)',
                          borderColor: `${item.color || 'hsl(var(--primary))'}33`,
                          animationDelay: `${Math.random() * 3}s`,
                          animationDuration: `${2 + Math.random() * 2}s`,
                      }}
                    />
                    {item.logoUrl && (
                        <Image
                        src={item.logoUrl}
                        alt={`${item.title} logo`}
                        width={192}
                        height={192}
                        className="object-contain relative z-10 drop-shadow-[0_4px_8px_rgba(0,0,0,0.7)] transition-transform duration-300 group-hover/item:scale-110"
                        />
                    )}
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

        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 md:gap-12 items-start">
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
                            Big Nyagz, born Nyaga Wandere, is a prominent figure in the electronic music scene, hailing from Nairobi, Kenya. He has cultivated a dedicated following through his innovative approach to music as a talented DJ, producer, and sound curator at Masshouse.
                        </p>
                    </div>
                </ScrollReveal>
                <ScrollReveal style={{ animationDelay: '150ms' }}>
                    <div className="text-base text-foreground/70 leading-relaxed space-y-4">
                        <h3 className='font-headline text-lg font-semibold text-primary'>Style and Sound</h3>
                        <p>
                            His distinctive blend of Afro-Electronic House is characterized by euphoric peaks and intense rhythms, seamlessly interwoven into a captivating sonic tapestry. His productions, which combine soulful vocals and intricate electronic layers, are a testament to his visionary spirit and commitment to pushing artistic boundaries, creating a visceral and unforgettable listening experience.
                        </p>
                    </div>
                </ScrollReveal>
                 <ScrollReveal style={{ animationDelay: '300ms' }}>
                    <div className="text-base text-foreground/70 leading-relaxed space-y-4">
                         <h3 className='font-headline text-lg font-semibold text-primary'>Artistic Approach</h3>
                        <p>
                           With his cutting-edge outlook, Big Nyagz navigates the electronic landscape with finesse, curating immersive sonic journeys. Each performance captures the essence of his unique style while forging new sonic frontiers, reflecting his artistic evolution.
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
    </section>
  );
}
