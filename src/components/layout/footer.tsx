'use client';

import Image from 'next/image';
import { useState, useEffect } from 'react';
import { SOCIAL_LINKS } from '@/lib/data';
import { LOGO_DATA, type LogoData } from '@/lib/logos';
import { ContactForm } from '@/components/ui/contact-form';
import { Mail, MapPin } from 'lucide-react';

function LogoCard({ logo }: { logo: LogoData }) {
  return (
    <div className="group relative flex h-[100px] w-[180px] flex-shrink-0 items-center justify-center overflow-hidden rounded-lg glass-card p-4">
      {logo.imageUrl ? (
        <div className="relative w-full h-full">
          <Image
            src={logo.imageUrl}
            alt={`${logo.name} logo`}
            fill
            className="object-contain transition-transform duration-300 group-hover:scale-110"
            sizes="180px"
          />
        </div>
      ) : (
        <logo.Icon className="h-auto w-[140px] transition-transform duration-300 group-hover:scale-110" />
      )}
    </div>
  );
}

function SocialIcon({ link }: { link: (typeof SOCIAL_LINKS)[0] }) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative"
      style={{ '--glow-color': link.color } as React.CSSProperties}
    >
      <div
        className="absolute -inset-2 rounded-full bg-[var(--glow-color)] opacity-0 blur-xl transition-opacity duration-300 group-hover:opacity-50"
        aria-hidden="true"
      />
      <div className="relative transform rounded-full bg-secondary/80 p-5 text-foreground backdrop-blur-sm transition-transform duration-300 group-hover:-translate-y-2 group-hover:scale-110">
        <link.Icon className="h-8 w-8" />
      </div>
    </a>
  );
}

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
          <h2 className="section-header-underline mb-12 text-center text-4xl font-bold text-white md:text-5xl">
            Contact & Booking
          </h2>
        
        <div className="mx-auto max-w-2xl">
            <ContactForm />

            <div className="my-16 flex flex-col items-center justify-center gap-8 text-center text-foreground/80 sm:flex-row sm:gap-12">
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

        <div className="pt-24 pb-24 sm:pt-32">
            <h2 className="section-header-underline mb-20 text-center text-4xl font-bold text-white md:text-5xl">
              Affiliations & Social Proof
            </h2>

          <div className="relative mx-auto max-w-5xl">
            <div className="flex flex-wrap justify-center gap-8">
              {LOGO_DATA.map((logo) => (
                <LogoCard key={logo.name} logo={logo} />
              ))}
            </div>
          </div>

          <div className="mt-24 flex flex-wrap items-center justify-center gap-x-10 gap-y-8">
            {SOCIAL_LINKS.map((link) => (
              <SocialIcon key={link.name} link={link} />
            ))}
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
