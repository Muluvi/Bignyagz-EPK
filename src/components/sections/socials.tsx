'use client';

import { SOCIAL_LINKS } from '@/lib/data';
import { ScrollReveal } from '../ui/scroll-reveal';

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

export default function SocialsSection() {
  return (
    <section id="socials" className="py-24 sm:py-32 bg-background">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <h2 className="section-header-underline mb-20 text-center text-4xl font-bold text-white md:text-5xl">
            Follow Me
          </h2>
        </ScrollReveal>
        <ScrollReveal>
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-8">
            {SOCIAL_LINKS.map((link) => (
              <SocialIcon key={link.name} link={link} />
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
