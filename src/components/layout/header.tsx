
'use client';

import { useState, useEffect } from 'react';
import { Music, Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { useScrollSpy } from '@/hooks/use-scroll-spy';

const NAV_LINKS = [
  { id: 'home', name: 'Home' },
  { id: 'biography', name: 'Biography' },
  { id: 'streaming', name: 'Figures' },
  { id: 'audience', name: 'Audience' },
  { id: 'socials', name: 'Socials' },
  { id: 'releases', name: 'Music' },
  { id: 'performance', name: 'Performance' },
  { id: 'affiliations', name: 'Affiliations' },
  { id: 'events', name: 'Events' },
  { id: 'contact', name: 'Contact' },
];

function ScrollProgressBar() {
  return (
    <div
      className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-primary to-accent origin-left"
      style={{
        animation: 'scroll-progress auto linear',
        animationTimeline: 'scroll(root)',
      }}
    />
  );
}

function NavLink({
  id,
  name,
  onClick,
  isActive,
}: {
  id: string;
  name: string;
  onClick?: () => void;
  isActive: boolean;
}) {
  const sectionSelector = `#${id}`;

  return (
    <a
      href={sectionSelector}
      onClick={onClick}
      className={cn(
        'group/navlink relative px-3 py-2 text-sm font-medium uppercase tracking-wider text-foreground/70 transition-colors hover:text-foreground',
        isActive && 'text-foreground'
      )}
    >
      {name}
      <span
        className={cn(
          'absolute inset-x-2 -bottom-2 h-0.5 bg-gradient-to-r from-primary to-accent opacity-0 transition-opacity duration-300',
          isActive ? 'opacity-100' : 'group-hover/navlink:opacity-100'
        )}
      />
    </a>
  );
}

function MobileMenu({
    isOpen,
    onClose,
}: {
    isOpen: boolean;
    onClose: () => void;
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
                                'w-full text-center text-xl font-medium p-6 transition-colors hover:bg-white/5 text-foreground/80'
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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const activeId = useScrollSpy(NAV_LINKS.map(l => l.id), { rootMargin: '-20% 0px -80% 0px' });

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
        className='fixed top-0 left-0 w-full z-40'
        style={{
          animation: 'scroll-header-background auto linear',
          animationTimeline: 'scroll(root)',
          animationRange: '0 50px',
        }}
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
                <NavLink key={link.id} {...link} isActive={activeId === link.id} />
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
      <MobileMenu isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
    </>
  );
}
