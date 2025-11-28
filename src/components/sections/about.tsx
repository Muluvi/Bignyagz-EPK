
'use client';

import Image from 'next/image';
import { placeholderImages } from '@/lib/placeholder-images';
import { NOTABLE_PERFORMANCES } from '@/lib/profile';
import { ScrollReveal } from '../ui/scroll-reveal';
import { cn } from '@/lib/utils';
import { CheckCircle2 } from 'lucide-react';

const biographyImages = placeholderImages.filter(p => p.id.startsWith('bio-gallery-'));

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

function MilestoneCard({ milestone, index }: { milestone: string; index: number }) {
  return (
    <ScrollReveal
      className="relative flex items-start gap-4 p-4 rounded-lg bg-card/50 border border-white/10"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="absolute -left-2.5 top-1/2 -translate-y-1/2">
        <CheckCircle2 className="w-5 h-5 text-primary bg-background rounded-full" />
      </div>
      <p className="text-sm text-foreground/80">{milestone}</p>
    </ScrollReveal>
  );
}

export default function AboutSection() {
  const bioPortrait = placeholderImages.find(p => p.id === 'biography-portrait');

  return (
    <section id="about" className="relative w-full py-12 px-4 bg-background">
      <GalleryMarquee />
      
      <div className="mt-12 space-y-10">
        <ScrollReveal className="space-y-4 text-center">
            <h2 className="font-headline text-3xl font-bold text-white">BIOGRAPHY</h2>
            <p className="text-base text-foreground/70 leading-relaxed max-w-prose mx-auto">
                Kelvin Murage, professionally known as Big Nyagz, is an Afro-Electronic House DJ & Producer from Nairobi, Kenya. He is also the founder of Masshouse Events, a distinguished event curation brand known for its exceptional experiences.
            </p>
            <p className="text-base text-foreground/70 leading-relaxed max-w-prose mx-auto">
                Big Nyagz’s musical style is deeply rooted in African rhythms, seamlessly blending them with modern electronic beats. His mission is to amplify and celebrate African culture and its rich ethnic diversity through his unique sound. He has established himself as a prominent figure in the Afro-house scene, captivating audiences both locally and internationally with his dynamic performances.
            </p>
        </ScrollReveal>

        <div className="relative">
             <div className="absolute left-[13px] top-0 h-full w-0.5 bg-border/50" />
            <div className="space-y-6">
                {NOTABLE_PERFORMANCES.map((item, index) => (
                    <MilestoneCard key={index} milestone={item} index={index} />
                ))}
            </div>
        </div>

      </div>
    </section>
  );
}
