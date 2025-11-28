
'use client';
import Image from 'next/image';
import { CURATED_EVENTS } from '@/lib/events';
import { ScrollReveal } from '@/components/ui/scroll-reveal';
import { ContactForm } from '@/components/ui/contact-form';
import { Mail, MapPin, Copy } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

function EventCard({ event, index }: { event: (typeof CURATED_EVENTS)[0], index: number }) {
  return (
    <ScrollReveal
      className="glass-card rounded-xl overflow-hidden animate-border-glow"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="relative aspect-[4/3] w-full">
        <Image
          src={event.imageUrl}
          alt={`Artwork for ${event.name}`}
          fill
          className="object-cover"
          sizes="90vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
      </div>
      <div className="p-4 space-y-2">
        <h3 className="font-headline text-lg font-bold text-white">{event.name}</h3>
        <p className="text-sm text-muted-foreground">{event.headliners}</p>
        <p className="text-xs text-primary/80">{event.dateAndVenue}</p>
      </div>
    </ScrollReveal>
  );
}

export default function EventsContactSection() {
    const { toast } = useToast();
    const email = 'bookings@bignyagz.com';
    const location = 'Nairobi, Kenya';
  
    const handleCopy = (text: string) => {
      navigator.clipboard.writeText(text);
      if (navigator.vibrate) {
        navigator.vibrate(50);
      }
      toast({
        title: "Copied to clipboard!",
        description: text,
      });
    };

  return (
    <section id="contact" className="w-full py-16 px-4 space-y-16 bg-background">
      <ScrollReveal className="space-y-4 text-center">
        <h2 className="font-headline text-3xl font-bold text-white">EVENTS & BOOKINGS</h2>
        <p className="text-base text-foreground/70 leading-relaxed max-w-prose mx-auto">
          From intimate club nights to festival stages, experience the energy of a Big Nyagz set. For booking inquiries, please use the form below.
        </p>
      </ScrollReveal>

      <div className="space-y-8">
        {CURATED_EVENTS.map((event, index) => (
          <EventCard key={event.id} event={event} index={index} />
        ))}
      </div>

      <div className="space-y-8">
        <ScrollReveal className="space-y-4">
          <div
            onClick={() => handleCopy(email)}
            className="flex items-center gap-4 glass-card p-4 rounded-lg cursor-pointer group transition-all duration-300 hover:bg-card/80 active:scale-95"
          >
            <Mail className="w-5 h-5 text-primary" />
            <span className="text-sm text-foreground/80 flex-1">{email}</span>
            <Copy className="w-4 h-4 text-muted-foreground transition-opacity opacity-0 group-hover:opacity-100" />
          </div>
          <div className="flex items-center gap-4 glass-card p-4 rounded-lg">
            <MapPin className="w-5 h-5 text-primary" />
            <span className="text-sm text-foreground/80">{location}</span>
          </div>
        </ScrollReveal>
        <ScrollReveal style={{ animationDelay: '200ms' }}>
          <ContactForm />
        </ScrollReveal>
      </div>
    </section>
  );
}
