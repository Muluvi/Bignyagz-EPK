
'use client';

import { useState, useEffect } from 'react';
import { SOCIAL_MEDIA_LINKS } from '@/lib/data';
import Image from 'next/image';

export default function Footer() {
  const [currentYear, setCurrentYear] = useState<string | null>(null);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear().toString());
  }, []);

  return (
    <footer
      id="footer"
      className="bg-background/80 backdrop-blur-lg mt-16"
    >
      <div className="mx-auto max-w-screen-xl px-4 py-12 space-y-8">
        <div className="flex justify-center items-center gap-4 flex-wrap">
          {SOCIAL_MEDIA_LINKS.map((social) => (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="relative w-14 h-14 bg-card/50 border border-white/10 backdrop-blur-sm rounded-full flex items-center justify-center group transition-all duration-300 ease-in-out hover:scale-110 active:scale-95"
              aria-label={social.name}
            >
              <Image
                src={social.iconUrl}
                alt={`${social.name} icon`}
                width={28}
                height={28}
                className="object-contain transition-transform duration-300 group-hover:scale-110"
              />
               <div 
                className="absolute inset-0 rounded-full transition-all duration-300 opacity-0 group-hover:opacity-100"
                style={{
                  boxShadow: `0 0 20px 3px ${social.color || 'hsl(var(--primary))'}`
                }} 
              />
            </a>
          ))}
        </div>
        <div className="border-t border-white/10 pt-8 text-center text-xs text-muted-foreground">
          <p>&copy; {currentYear ?? new Date().getFullYear()} BIG NYAGZ. All Rights Reserved.</p>
          <p className="mt-2">
            Designed & Developed with{' '}
            <a
              href="https://firebase.google.com/docs/studio"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary/80 hover:text-primary transition-colors"
            >
              Firebase Studio
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
