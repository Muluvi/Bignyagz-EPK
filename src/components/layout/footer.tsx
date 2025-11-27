'use client';

import { useState, useEffect } from 'react';
import { SOCIAL_LINKS } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';

export default function Footer() {
  const [currentYear, setCurrentYear] = useState<number | null>(null);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  return (
    <footer id="contact" className="bg-card/50 border-t border-border/50">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid md:grid-cols-3 gap-8 text-center md:text-left">
          <div className="flex flex-col items-center md:items-start">
            <h3 className="font-headline text-2xl text-primary">BIG NYAGZ</h3>
            <p className="text-muted-foreground">Nairobi, Kenya</p>
            <p className="text-muted-foreground mt-2">Represented by Masshouse</p>
          </div>
          <div className="flex flex-col items-center justify-center">
            <h4 className="text-lg font-semibold tracking-tight mb-4">Get in Touch</h4>
            <p className="text-muted-foreground">For bookings and inquiries:</p>
            <a href="mailto:bookings@bignyagz.com" className="text-accent hover:underline">
              bookings@bignyagz.com
            </a>
            <Button variant="outline" size="lg" className="mt-4 border-accent text-accent hover:bg-accent hover:text-accent-foreground">
              Booking Inquiry
            </Button>
          </div>
          <div className="flex flex-col items-center md:items-end">
            <h4 className="text-lg font-semibold tracking-tight mb-4">Follow Me</h4>
            <div className="flex space-x-4">
              {SOCIAL_LINKS.map(({ name, url, Icon }) => (
                <a
                  key={name}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  className="p-2 rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  <Icon className="h-6 w-6" />
                </a>
              ))}
            </div>
          </div>
        </div>
        <Separator className="my-8" />
        <div className="text-center text-muted-foreground text-sm">
          {currentYear ? <>© {currentYear} Big Nyagz. All Rights Reserved.</> : null}
        </div>
      </div>
    </footer>
  );
}
