
'use client';

import { useState, useEffect } from 'react';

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
        <div className="text-center">
            <h1 
                className="font-headline text-5xl md:text-7xl font-bold uppercase text-white tracking-widest"
                style={{ textShadow: '0 4px 15px rgba(0,0,0,0.5)' }}
            >
                BIG NYAGZ
            </h1>
            <p 
                className="text-lg text-primary tracking-[0.2em] uppercase mt-2 font-medium"
                style={{ textShadow: '0 2px 8px hsl(var(--primary) / 0.5)' }}
            >
                The Architect of Sound
            </p>
        </div>

        <div className="border-t border-white/10 pt-8 text-center text-xs text-muted-foreground">
          <p>&copy; {currentYear ?? ''} BIG NYAGZ. All Rights Reserved.</p>
          <div className="mt-2">
            Designed & Developed with{' '}
            <a
              href="https://firebase.google.com/docs/studio"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary/80 hover:text-primary transition-colors"
            >
              Firebase Studio
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
