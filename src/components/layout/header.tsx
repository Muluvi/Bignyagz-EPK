'use client';

import { useState, useEffect } from 'react';
import { Music } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useScrollSpy } from '@/hooks/use-scroll-spy';

const NAV_LINKS = [
  { id: 'home', name: 'Home' },
  { id: 'biography', name: 'Biography' },
  { id: 'live-moments', name: 'Live' },
  { id: 'releases', name: 'Music' },
  { id: 'events', name: 'Events' },
  { id: 'streaming', name: 'Streaming' },
  { id: 'contact', name: 'Contact' },
];

function ScrollProgressBar() {
  const [scroll, setScroll] = useState(0);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const handleScroll = () => {
        const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
        if (scrollHeight === clientHeight) {
            setScroll(0);
            return;
        }
        const scrollPercent = (scrollTop / (scrollHeight - clientHeight)) * 100;
        setScroll(scrollPercent);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
}, []);


  if (!isMounted) return null;

  return (
    <div
      className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-primary to-accent"
      style={{ width: `${scroll}%` }}
    />
  );
}

function NavLink({
  id,
  name,
  activeId,
}: {
  id: string;
  name: string;
  activeId: string | null;
}) {
  return (
    <a
      href={`#${id}`}
      className={cn(
        'relative px-3 py-2 text-sm font-medium uppercase tracking-wider text-foreground/70 transition-colors hover:text-foreground',
        { 'text-foreground': activeId === id }
      )}
    >
      {name}
      {activeId === id && (
        <span className="absolute inset-x-2 -bottom-2 h-0.5 bg-gradient-to-r from-primary to-accent" />
      )}
    </a>
  );
}

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const activeId = useScrollSpy(NAV_LINKS.map((link) => link.id));

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 w-full z-20 transition-all duration-300',
        isScrolled
          ? 'bg-background/80 backdrop-blur-lg shadow-lg'
          : 'bg-transparent'
      )}
    >
      <div className="container mx-auto px-4">
        <div className="relative flex h-16 items-center justify-between">
          <a
            href="#home"
            className="flex items-center gap-2 text-white/80 transition-opacity hover:text-white"
          >
            <Music className="h-8 w-8" />
            <span className="font-headline text-xl font-bold">BIG NYAGZ</span>
          </a>
          <nav className="hidden md:flex items-center gap-2">
            {NAV_LINKS.map((link) => (
              <NavLink key={link.id} {...link} activeId={activeId} />
            ))}
          </nav>
        </div>
      </div>
      <ScrollProgressBar />
    </header>
  );
}
