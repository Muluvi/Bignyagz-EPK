
'use client';

import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { NAV_LINKS } from '@/lib/data';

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

function MobileMenu({
    isOpen,
    onClose,
}: {
    isOpen: boolean;
    onClose: () => void;
}) {
    return (
        <div 
            className={cn(
                "fixed inset-0 z-50 bg-background/90 backdrop-blur-lg transition-opacity duration-300 md:hidden",
                isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
            )} 
            onClick={onClose}
        >
            <div 
                className={cn(
                    "fixed top-0 right-0 h-full w-full max-w-xs bg-background/95 shadow-2xl transition-transform duration-300 ease-in-out",
                    isOpen ? "translate-x-0" : "translate-x-full"
                )}
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex justify-end items-center p-4 border-b border-white/10">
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
                            className="w-full text-center text-2xl font-medium p-6 transition-colors hover:bg-white/5 active:bg-white/10 text-foreground/80"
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
        <div className="mx-auto px-4 w-full max-w-screen-xl">
          <div className="relative flex h-16 items-center justify-end">
            <div className="md:hidden">
                <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={() => setMobileMenuOpen(true)} 
                    aria-label="Open menu"
                    className="active:bg-white/10"
                >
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
