'use client';

import { placeholderImages } from '@/lib/placeholder-images';
import { CURATED_EVENTS } from '@/lib/events';
import EventCard from '@/components/ui/event-card';
import { ScrollReveal } from '../ui/scroll-reveal';

function ParallaxHero() {
  const heroImage = placeholderImages.find(img => img.id === 'event-hero');
  if (!heroImage) return null;

  return (
    <div className="absolute inset-0">
        <div 
            className="absolute inset-0 parallax-bg"
            style={{ 
                backgroundImage: `url(${heroImage.imageUrl})`,
                backgroundPosition: '80% 50%',
            }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
    </div>
  );
}

export default function EventsSection() {
  return (
    <section 
      id="events" 
      className="py-24 sm:py-32 bg-background"
    >
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <div className="relative min-h-[50vh] md:min-h-[70vh] flex items-center rounded-2xl overflow-hidden mb-24">
            <ParallaxHero />
            <div className="relative z-10 w-full md:w-2/3 lg:w-1/2 p-8 md:p-12">
                <div className="glass-card p-8 rounded-xl">
                    <h2 className="text-4xl font-headline font-bold text-white mb-6">
                    Curated by Masshouse
                    </h2>
                    <p className="text-foreground/80 leading-relaxed" style={{ lineHeight: 1.8 }}>
                    Beyond the decks, Big Nyagz is a pivotal force in Nairobi's electronic music scene as the Head of Events for Masshouse. He meticulously curates and executes unforgettable experiences, blending international talent with local culture.
                    </p>
                    <h3 className="text-2xl font-headline font-semibold text-white mt-8 mb-4">
                    Notable Curated Events
                    </h3>
                    <ul className="space-y-2 text-primary/90">
                    <li>• Viringo ft. Themba</li>
                    <li>• Dlala Thukzin</li>
                    <li>• Oscar Mbo Live</li>
                    </ul>
                </div>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <h2 className="section-header-underline text-4xl md:text-5xl font-headline text-center font-bold text-white mb-20">
            Event Highlights
          </h2>
        </ScrollReveal>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16">
          {CURATED_EVENTS.map((event, index) => (
            <ScrollReveal
              key={event.id}
              className="animate-reveal"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <EventCard event={event} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
