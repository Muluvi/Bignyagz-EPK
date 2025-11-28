
'use client';

import Image from 'next/image';
import { LOGO_DATA, type LogoData } from '@/lib/logos';
import { ScrollReveal } from '../ui/scroll-reveal';

function LogoCard({ logo }: { logo: LogoData }) {
  return (
    <div className="group relative flex h-[100px] w-[180px] flex-shrink-0 items-center justify-center overflow-hidden rounded-lg glass-card p-4">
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
    </div>
  );
}

export default function AffiliationsSection() {
  return (
    <section id="affiliations" className="py-16 sm:py-24 bg-background/90">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <h2 className="section-header-underline mb-12 md:mb-20 text-center text-4xl font-bold text-white md:text-5xl">
            Affiliations & Social Proof
          </h2>
        </ScrollReveal>

        <ScrollReveal style={{ animationDelay: '200ms' }}>
          <div className="relative mx-auto max-w-5xl">
            <div className="flex flex-wrap justify-center gap-4 md:gap-8">
              {LOGO_DATA.map((logo) => (
                  <LogoCard key={logo.name} logo={logo} />
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
