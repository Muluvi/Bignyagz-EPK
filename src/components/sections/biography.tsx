'use client';

import Image from 'next/image';
import { placeholderImages } from '@/lib/placeholder-images';
import { Blockquote } from '@/components/ui/blockquote';
import { ScrollReveal } from '../ui/scroll-reveal';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

function Keyword({ children, tooltipText, tooltipImage }: { children: React.ReactNode, tooltipText?: string, tooltipImage?: string }) {
    return (
        <TooltipProvider delayDuration={100}>
            <Tooltip>
                <TooltipTrigger asChild>
                    <span className="text-accent font-bold cursor-pointer transition-all duration-300 border-b-2 border-accent/50 hover:bg-accent/10 py-1">
                        {children}
                    </span>
                </TooltipTrigger>
                <TooltipContent className="max-w-xs text-center p-0 overflow-hidden">
                    {tooltipImage && (
                         <div className="relative h-32 w-full">
                            <Image src={tooltipImage} alt={tooltipText || ''} layout="fill" objectFit="cover" />
                        </div>
                    )}
                    {tooltipText && <p className="p-3">{tooltipText}</p>}
                </TooltipContent>
            </Tooltip>
        </TooltipProvider>
    );
}


export default function BiographySection() {
  const bioPortrait = placeholderImages.find(img => img.id === 'biography-portrait');
  const masshouseLogo = "https://res.cloudinary.com/da5j0zjok/image/upload/v1764281124/14d12c_85615abeb9ab4307ac5ddde2718228c4_mv2_2_rvyylr.png";
  const nairobiSkyline = "https://res.cloudinary.com/da5j0zjok/image/upload/v1764276930/IG-6112_sc3wmx.jpg";
  const backgroundHero = placeholderImages.find(img => img.id === 'event-hero');


  return (
    <section 
      id="biography" 
      className="relative text-foreground overflow-hidden py-24 sm:py-32"
    >
      {backgroundHero && (
         <div 
            className="absolute inset-0 parallax-bg ken-burns-animation"
            style={{ 
                backgroundImage: `url(${backgroundHero.imageUrl})`,
            }}
        />
      )}
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm"></div>

      <div className="container mx-auto px-4 relative z-10">
        <ScrollReveal>
          <h2 className="section-header-underline text-4xl md:text-5xl font-headline text-center font-bold text-white mb-12 md:mb-20">
            The Architect of Sound
          </h2>
        </ScrollReveal>
        
        <div className="grid lg:grid-cols-2 gap-8 md:gap-16 items-start">
            <div className="space-y-8">
                <ScrollReveal style={{ animationDelay: '200ms' }}>
                    <div className="p-6 md:p-8 rounded-lg glass-card">
                        <h3 className="text-2xl md:text-3xl font-headline text-white mb-4">Pioneering a Movement</h3>
                        <div className="space-y-6 text-base md:text-lg text-foreground/80" style={{ lineHeight: 1.8 }}>
                            <p>
                              From the heart of <Keyword tooltipText="Nairobi, Kenya - A hub of cultural and musical innovation." tooltipImage={nairobiSkyline}>Nairobi's</Keyword> vibrant music scene, Big Nyagz is pioneering a unique <Keyword tooltipText="A fusion of deep house, techno, and traditional African rhythms.">Afro-Electronic House</Keyword> sound that bridges continents. With a fast-growing digital footprint, he commands a loyal following, backed by significant streaming numbers and prominent playlist placements.
                            </p>
                            <p>
                              As a producer, his signature style is a complex blend of deep, soulful house and the raw energy of African percussion. As a DJ, his sets are legendary—a pilgrimage into sound that commands dance floors from intimate gatherings to festival main stages.
                            </p>
                        </div>
                    </div>
                </ScrollReveal>
                
                <ScrollReveal style={{ animationDelay: '300ms' }}>
                    <Blockquote className="my-8 md:my-12 glass-card p-6 md:p-8 rounded-lg border-l-4 border-accent">
                        <p className="text-xl md:text-2xl font-headline italic text-primary">
                            "Euphoric peaks and intense rhythms woven into a captivating sonic tapestry."
                        </p>
                    </Blockquote>
                </ScrollReveal>
            </div>

            <div className="space-y-8 lg:mt-24">
                {bioPortrait && (
                    <ScrollReveal style={{ animationDelay: '400ms' }}>
                        <div className="relative aspect-square w-full rounded-lg overflow-hidden artwork-breathing-glow">
                            <Image 
                                src={bioPortrait.imageUrl} 
                                alt={bioPortrait.description}
                                fill
                                className="object-cover"
                                sizes="(max-width: 1024px) 100vw, 50vw"
                            />
                        </div>
                    </ScrollReveal>
                )}
                
                <ScrollReveal style={{ animationDelay: '500ms' }}>
                    <div className="p-6 md:p-8 rounded-lg glass-card">
                        <h3 className="text-2xl md:text-3xl font-headline text-white mb-4">Curator and Visionary</h3>
                        <div className="space-y-6 text-base md:text-lg text-foreground/80" style={{ lineHeight: 1.8 }}>
                            <p>
                                Beyond his personal artistry, Big Nyagz is a central figure in East Africa's electronic music community. As the Head of Events for the influential <Keyword tooltipText="A Nairobi-based collective dedicated to pushing electronic music culture." tooltipImage={masshouseLogo}>Masshouse</Keyword> collective, he has been instrumental in curating experiences that have put Nairobi on the global dance map.
                            </p>
                        </div>
                    </div>
              </ScrollReveal>
            </div>
        </div>
      </div>
    </section>
  );
}
