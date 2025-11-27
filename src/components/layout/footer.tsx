'use client';

import { useState, useEffect } from 'react';
import { SOCIAL_LINKS } from '@/lib/data';
import { LOGO_DATA, type LogoData } from '@/lib/logos';
import { Marquee } from '@/components/ui/marquee';
import { cn } from '@/lib/utils';
import { ScrollReveal } from '../scroll-reveal';

function LogoCard({ logo }: { logo: LogoData }) {
  return (
    <div className="group relative flex h-[100px] w-[180px] flex-shrink-0 items-center justify-center overflow-hidden rounded-lg glass-card">
      <logo.Icon className="h-auto w-[140px] transition-transform duration-300 group-hover:scale-110" />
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

  const midPoint = Math.ceil(LOGO_DATA.length / 2);
  const firstRow = LOGO_DATA.slice(0, midPoint);
  const secondRow = LOGO_DATA.slice(midPoint);

  return (
    <footer
      id="affiliations"
      className="relative overflow-hidden border-t border-white/10 bg-background py-24 sm:py-32"
    >
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <h2 className="section-header-underline mb-20 text-center text-4xl font-bold text-white md:text-5xl">
            Affiliations &amp; Social Proof
          </h2>
        </ScrollReveal>

        <div className="group/marquee relative w-full space-y-8 overflow-hidden">
          <Marquee pauseOnHover duration="25s">
            {firstRow.map((logo) => (
              <LogoCard key={logo.name} logo={logo} />
            ))}
          </Marquee>
          <Marquee pauseOnHover reverse duration="25s">
            {secondRow.map((logo) => (
              <LogoCard key={logo.name} logo={logo} />
            ))}
          </Marquee>
          <div className="pointer-events-none absolute inset-y-0 left-0 w-1/6 bg-gradient-to-r from-background to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-1/6 bg-gradient-to-l from-background to-transparent" />
        </div>

        <div className="mt-24 flex flex-wrap items-center justify-center gap-x-10 gap-y-8">
          {SOCIAL_LINKS.map((link) => (
            <SocialIcon key={link.name} link={link} />
          ))}
        </div>

        <div className="mt-24 border-t border-white/10 pt-8 text-center text-sm text-muted-foreground">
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
