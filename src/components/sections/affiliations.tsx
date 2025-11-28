
'use client';

import Image from 'next/image';
import { LOGO_DATA, type LogoData } from '@/lib/logos';
import { ScrollReveal } from '../ui/scroll-reveal';
import { cn } from '@/lib/utils';

function LogoCard({ logo }: { logo: LogoData }) {
  return (
    <div className="group relative flex h-[100px] w-[180px] flex-shrink-0 items-center justify-center overflow-hidden rounded-lg glass-card p-4 transition-transform duration-300 hover:scale-105">
      {logo.imageUrl ? (
        <div className="relative w-full h-full">
          <Image
            src={logo.imageUrl}
            alt={`${logo.name} logo`}
            fill
            className="object-contain transition-transform duration-300 group-hover:scale-110 invert-0 dark:invert"
            sizes="180px"
          />
        </div>
      ) : (
        <logo.Icon className="h-auto w-[140px] transition-transform duration-300 group-hover:scale-110" />
      )}
       <div 
        className={cn(
          "absolute inset-0 rounded-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100",
          "bg-[radial-gradient(circle_at_center,hsl(var(--primary)/0.1),transparent_60%)]"
        )}
      />
    </div>
  );
}

const LogoMarquee = ({ logos }: { logos: LogoData[] }) => {
    const marqueeLogos = [...logos, ...logos, ...logos];
    return (
        <div className="flex animate-marquee">
            {marqueeLogos.map((logo, index) => (
                <div key={`${logo.name}-${index}`} className="mx-4">
                    <LogoCard logo={logo} />
                </div>
            ))}
        </div>
    )
}

export default function AffiliationsSection() {
  return (
    <section id="affiliations" className="py-16 sm:py-24 bg-background/90 overflow-hidden">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <h2 className="section-header-underline mb-12 md:mb-20 text-center text-4xl font-bold text-white md:text-5xl">
            Affiliations & Social Proof
          </h2>
        </ScrollReveal>

        <ScrollReveal style={{ animationDelay: '200ms' }}>
          <div className="relative w-full group/marquee">
            <div className="group-hover/marquee:[animation-play-state:paused]">
                <LogoMarquee logos={LOGO_DATA} />
            </div>
            <div className="pointer-events-none absolute inset-y-0 left-0 w-1/6 bg-gradient-to-r from-background to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-1/6 bg-gradient-to-l from-background to-transparent" />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
