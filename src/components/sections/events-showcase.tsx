
'use client';
import { ScrollReveal } from '@/components/ui/scroll-reveal';
import { CURATED_EVENTS } from '@/lib/events';
import EventCard from '@/components/ui/event-card';
import { Ticket } from 'lucide-react';

export default function EventsShowcase() {
    
  return (
    <section id="events-showcase" className="w-full py-12 px-4 space-y-12">
      <ScrollReveal className="space-y-4 text-center">
        <h2 className="font-headline text-3xl font-bold text-gradient flex items-center justify-center gap-3"><Ticket className="w-8 h-8" />Curated Events</h2>
        <p className="text-base text-foreground/70 leading-relaxed max-w-prose mx-auto">
          A glimpse into the unforgettable experiences crafted by Big Nyagz.
        </p>
      </ScrollReveal>

      <ScrollReveal className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8">
        {CURATED_EVENTS.map((event, index) => (
            <div 
                key={event.id}
                style={{ animationDelay: `${index * 150}ms` }}
                className='animate-slide-up-fade-in opacity-0'
            >
                <EventCard event={event} />
            </div>
        ))}
      </ScrollReveal>
    </section>
  );
}
