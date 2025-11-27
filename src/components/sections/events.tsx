'use client';

import Image from 'next/image';
import { placeholderImages } from '@/lib/placeholder-images';
import { CURATED_EVENTS } from '@/lib/events';
import { ScrollReveal } from '@/components/scroll-reveal';
import EventCard from '@/components/ui/event-card';

function ParallaxHero() {
  const heroImage = placeholderImages.find(img => img.id === 'event-hero');

  return (
    <div className="absolute top-0 right-0 w-full md:w-2/3 h-full overflow-hidden">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover object-center"
          style={{ objectPosition: '80% 50%' }}
          sizes="(max-width: 768px) 100vw, 67vw"
          priority
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/50 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
    </div>
  );
}

export default function EventsSection() {
  return (
    <section id="events" className="py-24 sm:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="relative min-h-[50vh] md:min-h-[70vh] flex items-center rounded-2xl overflow-hidden mb-24">
          <ParallaxHero />
          <div className="relative z-10 w-full md:w-1/2 lg:w-1/3 p-8 md:p-12">
            <ScrollReveal>
              <h2 className="text-4xl font-headline font-bold text-white mb-6">
                Head of Events at Masshouse
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={200}>
              <p className="text-foreground/80 leading-relaxed" style={{ lineHeight: 1.8 }}>
                Beyond the decks, Big Nyagz is a pivotal force in Nairobi's electronic music scene as the Head of Events for Masshouse. He meticulously curates and executes unforgettable experiences, blending international talent with local culture.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={400}>
              <h3 className="text-2xl font-headline font-semibold text-white mt-8 mb-4">
                Notable Curated Events
              </h3>
              <ul className="space-y-2 text-primary/90">
                <li>• Viringo ft. Themba</li>
                <li>• Dlala Thukzin</li>
                <li>• Oscar Mbo Live</li>
              </ul>
            </ScrollReveal>
          </div>
        </div>

        <h2 className="text-4xl md:text-5xl font-headline text-center font-bold text-white mb-20 section-header-underline">
          Event Highlights
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16">
          {CURATED_EVENTS.map((event, index) => (
            <ScrollReveal key={event.id} delay={index * 150}>
              <EventCard event={event} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
