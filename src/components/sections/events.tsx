import Image from 'next/image';
import { NOTABLE_EVENTS } from '@/lib/data';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { ScrollReveal } from '../scroll-reveal';

export default function EventsSection() {
  return (
    <section id="events" className="py-20 md:py-32 bg-black/50 relative overflow-hidden">
        <div className="absolute inset-0 animated-gradient opacity-10" />
        <div className="container mx-auto px-4 relative">
            <ScrollReveal>
            <h2 className="font-headline text-4xl md:text-5xl uppercase text-center mb-4">
                Head of Events at <span className="text-primary">Masshouse</span>
            </h2>
            <p className="text-lg text-muted-foreground text-center max-w-3xl mx-auto mb-12">
                Beyond the decks, I lead event curation and management at Masshouse, bringing world-class electronic music experiences to Nairobi.
            </p>
            </ScrollReveal>

            <ScrollReveal delay={200}>
            <Accordion type="single" collapsible className="w-full max-w-4xl mx-auto" defaultValue="viringo">
                {NOTABLE_EVENTS.map((event) => (
                <AccordionItem key={event.id} value={event.id} className="border border-border/50 rounded-lg mb-4 bg-card/50 backdrop-blur-sm">
                    <AccordionTrigger className="p-6 text-left hover:no-underline">
                    <div className="flex flex-col md:flex-row md:items-center gap-4">
                        <h3 className="font-headline text-2xl md:text-3xl text-primary">{event.title}</h3>
                        <p className="text-sm md:text-base font-normal text-muted-foreground">{event.headliners}</p>
                    </div>
                    </AccordionTrigger>
                    <AccordionContent className="p-6 pt-0">
                    <div className="grid md:grid-cols-2 gap-6 items-center">
                        <div className="relative aspect-video rounded-md overflow-hidden">
                            <Image
                                src={event.image.url}
                                alt={`Image from ${event.title} event`}
                                fill
                                className="object-cover"
                                data-ai-hint={event.image.hint}
                            />
                        </div>
                        <p className="text-muted-foreground">{event.description}</p>
                    </div>
                    </AccordionContent>
                </AccordionItem>
                ))}
            </Accordion>
            </ScrollReveal>
        </div>
    </section>
  );
}
