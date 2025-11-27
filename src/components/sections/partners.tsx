import Image from 'next/image';
import { BRAND_PARTNERS } from '@/lib/data';
import { ScrollReveal } from '../scroll-reveal';

export default function PartnersSection() {
  return (
    <section id="partners" className="py-20 md:py-32 bg-card/30">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <h2 className="font-headline text-4xl md:text-5xl uppercase text-center mb-12">
            Brand Partners
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={200}>
          <div className="flex justify-center items-center flex-wrap gap-8 md:gap-12">
            {BRAND_PARTNERS.map((partner, index) => (
              <a
                key={partner.name}
                href={partner.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="relative h-12 w-32 grayscale hover:grayscale-0 transition-all duration-300"
                aria-label={partner.name}
              >
                <Image
                  src={partner.logoUrl}
                  alt={`${partner.name} logo`}
                  fill
                  className="object-contain"
                />
              </a>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
