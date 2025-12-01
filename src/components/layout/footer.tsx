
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
        <div className="border-t border-white/10 pt-8 text-center text-xs text-muted-foreground">
          <p>&copy; {currentYear ?? new Date().getFullYear()} BIG NYAGZ. All Rights Reserved.</p>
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
