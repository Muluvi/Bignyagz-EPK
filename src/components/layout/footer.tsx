'use client';

import { useState, useEffect } from 'react';
import { ContactForm } from '@/components/ui/contact-form';
import { Mail, MapPin } from 'lucide-react';
import { ScrollReveal } from '@/components/ui/scroll-reveal';

export default function Footer() {
  const [currentYear, setCurrentYear] = useState('');

  useEffect(() => {
    setCurrentYear(new Date().getFullYear().toString());
  }, []);

  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-white/10 bg-background pt-24 sm:pt-32"
    >
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <h2 className="section-header-underline mb-12 text-center text-4xl font-bold text-white md:text-5xl">
            Contact & Booking
          </h2>
        </ScrollReveal>
        
        <div className="mx-auto max-w-2xl">
          <ScrollReveal>
            <ContactForm />
          </ScrollReveal>

            <div className="my-16 flex flex-col items-center justify-center gap-8 text-center text-foreground/80 sm:flex-row sm:gap-12 animate-reveal">
                <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-primary" />
                    <a href="mailto:bookings@bignyagz.com" className="hover:text-primary transition-colors">bookings@bignyagz.com</a>
                </div>
                <div className="flex items-center gap-3">
                    <MapPin className="h-5 w-5 text-primary" />
                    <span>Nairobi, Kenya</span>
                </div>
            </div>
        </div>

        <div className="border-t border-white/10 py-8 text-center text-sm text-muted-foreground">
          <p>&copy; {currentYear} BIG NYAGZ. All Rights Reserved.</p>
          <p className="mt-2">
            Designed &amp; Developed by{' '}
            <a
              href="https://firebase.google.com/docs/studio"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary/80 hover:text-primary"
            >
              Firebase Studio
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
