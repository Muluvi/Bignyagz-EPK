
'use client';
import { CURATED_EVENTS } from '@/lib/events';
import { ScrollReveal } from '@/components/ui/scroll-reveal';
import { ContactForm } from '@/components/ui/contact-form';
import { Mail, MapPin, Copy, Phone } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import EventCard from '../ui/event-card';
import { cn } from '@/lib/utils';
import { useState } from 'react';

export default function EventsContactSection() {
    const { toast } = useToast();
    const [copiedItem, setCopiedItem] = useState('');
    const email = 'nyaga@masshouse.live';
    const phone = '+254 705 980 054';
    const location = 'Nairobi, Kenya';
  
    const handleCopy = (text: string, type: string) => {
      navigator.clipboard.writeText(text);
      if (navigator.vibrate) {
        navigator.vibrate(50);
      }
      toast({
        title: `Copied ${type} to clipboard!`,
        description: text,
      });

      setCopiedItem(type);
      setTimeout(() => setCopiedItem(''), 700);
    };

  return (
    <section id="contact" className="w-full py-12 px-4 space-y-12 bg-background">
      <ScrollReveal className="space-y-4 text-center">
        <h2 className="font-headline text-3xl font-bold text-white">EVENTS & BOOKINGS</h2>
        <p className="text-base text-foreground/70 leading-relaxed max-w-prose mx-auto">
          From intimate club nights to festival stages, experience the energy of a Big Nyagz set. For booking inquiries, please use the form below.
        </p>
      </ScrollReveal>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
        {CURATED_EVENTS.map((event, index) => (
           <ScrollReveal key={event.id} style={{ animationDelay: `${index * 150}ms`}}>
             <EventCard event={event} />
           </ScrollReveal>
        ))}
      </div>

      <div className="max-w-4xl mx-auto space-y-8">
        <ScrollReveal className="space-y-4">
            <div
                onClick={() => handleCopy(email, 'email')}
                className={cn(
                    "flex items-center gap-4 glass-card p-4 rounded-lg cursor-pointer group transition-all duration-300 hover:bg-card/80 active:scale-95",
                    copiedItem === 'email' && 'animate-copy-glow'
                )}
            >
                <Mail className="w-5 h-5 text-primary" />
                <span className="text-sm text-foreground/80 flex-1">{email}</span>
                <Copy className="w-4 h-4 text-muted-foreground transition-opacity opacity-0 group-hover:opacity-100" />
            </div>
            <div
                onClick={() => handleCopy(phone, 'phone')}
                className={cn(
                    "flex items-center gap-4 glass-card p-4 rounded-lg cursor-pointer group transition-all duration-300 hover:bg-card/80 active:scale-95",
                    copiedItem === 'phone' && 'animate-copy-glow'
                )}
            >
                <Phone className="w-5 h-5 text-primary" />
                <span className="text-sm text-foreground/80 flex-1">{phone}</span>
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
