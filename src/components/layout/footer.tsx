
'use client';

import { useState, useEffect } from 'react';

export default function Footer() {
  const [currentYear, setCurrentYear] = useState('');

  useEffect(() => {
    setCurrentYear(new Date().getFullYear().toString());
  }, []);

  return (
    <footer
      id="footer"
      className="bg-background"
    >
      <div className="mx-auto max-w-screen-xl px-4 py-8">
        <div className="border-t border-white/10 pt-8 text-center text-xs text-muted-foreground">
          <p>&copy; {currentYear} BIG NYAGZ. All Rights Reserved.</p>
          <p className="mt-2">
            Designed & Developed with{' '}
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
