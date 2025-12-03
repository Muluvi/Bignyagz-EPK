
'use client';

import { useState, useEffect } from 'react';
import { Menu, X, ArrowUp } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { NAV_LINKS } from '@/lib/data';
import { useScrollSpy } from '@/hooks/use-scroll-spy';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

function ScrollProgressBar() {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const updateScrollProgress = () => {
            const scrollProgress = window.scrollY;
            const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (docHeight > 0) ? (scrollProgress / docHeight) * 100 : 0;
            setProgress(scrolled);
        };

        window.addEventListener('scroll', updateScrollProgress, { passive: true });
        return () => window.removeEventListener('scroll', updateScrollProgress);
    }, []);

    return (
        <div
            className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-primary to-accent origin-left"
            style={{ width: `${progress}%` }}
        />
    );
}

function BackToTopButton() {
    const [isVisible, setIsVisible] = useState(false);
    
    useEffect(() => {
        const toggleVisibility = () => {
            if (window.scrollY > window.innerHeight * 0.8) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        window.addEventListener('scroll', toggleVisibility, { passive: true });
        toggleVisibility();

        return () => window.removeEventListener('scroll', toggleVisibility);
    }, []);

    const scrollToTop = () => {
        if (typeof navigator !== 'undefined' && navigator.vibrate) {
            navigator.vibrate(50);
        }
        window.scrollTo({
            top: 0,
            behavior: 'smooth',
        });
    };

    return (
        <Button
            size="icon"
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className={cn(
                'fixed bottom-4 right-4 z-50 rounded-full w-12 h-12 bg-primary/80 text-primary-foreground backdrop-blur-sm transition-all duration-300 hover:bg-primary',
                isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-0'
            )}
            style={{
                bottom: `calc(1rem + env(safe-area-inset-bottom))`,
                right: `calc(1rem + env(safe-area-inset-right))`,
            }}
        >
            <ArrowUp className="h-6 w-6" />
        </Button>
    );
}

function NavDots() {
    const sectionIds = NAV_LINKS.map(link => link.id);
    const activeId = useScrollSpy(sectionIds);

    return (
        <nav 
            className="fixed right-4 top-1/2 -translate-y-1/2 z-50 hidden md:flex flex-col gap-3"
            style={{ right: `calc(1rem + env(safe-area-inset-right))` }}
        >
            {NAV_LINKS.map(link => (
                <TooltipProvider key={link.id} delayDuration={100}>
                    <Tooltip>
                        <TooltipTrigger asChild>
                            <a 
                                href={`#${link.id}`} 
                                className="relative flex items-center group p-2"
                                aria-label={`Scroll to ${link.name} section`}
                            >
                                <div className={cn(
                                    "w-2.5 h-2.5 rounded-full bg-white/50 transition-all duration-300 group-hover:bg-primary group-hover:scale-125",
                                    activeId === link.id && 'scale-150 bg-primary shadow-[0_0_10px_2px] shadow-primary/50'
                                )} />
                            </a>
                        </TooltipTrigger>
                        <TooltipContent side="left" className="bg-card/80 backdrop-blur-sm border-primary/20 text-foreground">
                            <p>{link.name}</p>
                        </TooltipContent>
                    </Tooltip>
                </TooltipProvider>
            ))}
        </nav>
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
                    "fixed top-0 right-0 h-full w-full max-w-xs bg-background/95 shadow-2xl transition-transform duration-300 ease-in-out flex flex-col",
                    isOpen ? "translate-x-0" : "translate-x-full"
                )}
                style={{ 
                    paddingTop: `env(safe-area-inset-top)`,
                    paddingBottom: `env(safe-area-inset-bottom)`,
                    paddingRight: `env(safe-area-inset-right)`,
                }}
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex justify-between items-center p-4 border-b border-white/10">
                     <div className='text-left'>
                        <h3 className="font-headline text-lg font-bold text-white">BIG NYAGZ</h3>
                        <p className="text-xs text-muted-foreground">The Architect of Sound</p>
                    </div>
                    <Button variant="ghost" size="icon" onClick={onClose} aria-label="Close menu">
                        <X className="h-6 w-6" />
                    </Button>
                </div>
                <nav className="flex flex-col items-center justify-center flex-1">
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
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
            isScrolled ? 'bg-background/80 backdrop-blur-lg' : 'bg-transparent'
        )}
        style={{ paddingTop: `env(safe-area-inset-top)` }}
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
        {isMounted && isScrolled && <ScrollProgressBar />}
      </header>
      <MobileMenu isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
      {isMounted && <NavDots />}
      {isMounted && <BackToTopButton />}
    </>
  );
}
