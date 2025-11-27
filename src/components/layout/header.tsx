'use client';

import { useState, useEffect } from 'react';
import { Music, Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useScrollSpy } from '@/hooks/use-scroll-spy';
import { useIsMobile } from '@/hooks/use-mobile';
import { Button } from '@/components/ui/button';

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
  onClick,
}: {
  id: string;
  name: string;
  activeId: string | null;
  onClick?: () => void;
}) {
  return (
    <a
      href={`#${id}`}
      onClick={onClick}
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

function MobileMenu({
    isOpen,
    onClose,
    activeId
}: {
    isOpen: boolean;
    onClose: () => void;
    activeId: string | null;
}) {
    return (
        <div className={cn(
            "fixed inset-0 z-50 bg-background/80 backdrop-blur-lg transition-opacity duration-300 md:hidden",
            isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        )} onClick={onClose}>
            <div 
                className={cn(
                    "fixed top-0 right-0 h-full w-full max-w-xs bg-background shadow-2xl transition-transform duration-300 ease-in-out",
                    isOpen ? "translate-x-0" : "translate-x-full"
                )}
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex justify-between items-center p-4 border-b border-white/10">
                    <span className="font-headline text-xl font-bold">Navigation</span>
                    <Button variant="ghost" size="icon" onClick={onClose} aria-label="Close menu">
                        <X className="h-6 w-6" />
                    </Button>
                </div>
                <nav className="flex flex-col items-center justify-center h-full -mt-16">
                    {NAV_LINKS.map((link) => (
                        <a
                            key={link.id}
                            href={`#${link.id}`}
                            onClick={onClose}
                            className={cn(
                                'w-full text-center text-xl font-medium p-6 transition-colors hover:bg-white/5',
                                activeId === link.id ? 'text-primary' : 'text-foreground/80'
                            )}
                        >
                            {link.name}
                        </a>
                    ))}
                </nav>
            </div>
        </div>
    );
}

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const activeId = useScrollSpy(NAV_LINKS.map((link) => link.id));
  const isMobile = useIsMobile();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleMenuToggle = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };
  
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [mobileMenuOpen]);

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 w-full z-40 transition-all duration-300',
          isScrolled
            ? 'bg-background/80 backdrop-blur-lg shadow-lg'
            : 'bg-transparent'
        )}
      >
        <div className="container mx-auto px-4">
          <div className="relative flex h-20 items-center justify-between">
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
            <div className="md:hidden">
                <Button variant="ghost" size="icon" onClick={handleMenuToggle} aria-label="Open menu">
                    <Menu className="h-8 w-8" />
                </Button>
            </div>
          </div>
        </div>
        <ScrollProgressBar />
      </header>
      <MobileMenu isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} activeId={activeId} />
    </>
  );
}
