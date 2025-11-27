
'use client';
import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '@/lib/data';
import { useScrollSpy } from '@/hooks/use-scroll-spy';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

function ScrollProgressBar() {
  const [width, setWidth] = useState(0);
  const [isClient, setIsClient] = useState(false);
  const animationFrameId = useRef<number | null>(null);

  useEffect(() => {
    setIsClient(true);

    const handleScroll = () => {
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
      animationFrameId.current = requestAnimationFrame(() => {
        const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
        if (scrollHeight - clientHeight > 0) {
          const scrolled = (scrollTop / (scrollHeight - clientHeight)) * 100;
          setWidth(scrolled);
        } else {
          setWidth(0);
        }
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    
    return () => {
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  if (!isClient) {
    return <div className="fixed top-0 left-0 right-0 h-1 z-50" />;
  }

  return (
    <div className="fixed top-0 left-0 right-0 h-1 z-50">
      <div
        className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-150 ease-out"
        style={{ width: `${width}%` }}
      />
    </div>
  );
}


export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const sectionIds = NAV_LINKS.map((link) => link.id);
  const activeId = useScrollSpy(sectionIds, { rootMargin: '-50% 0px -50% 0px' });
  
  const toggleMenu = () => setIsOpen(!isOpen);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen]);

  return (
    <>
      <ScrollProgressBar />
      <header className="fixed top-4 right-4 z-50">
        <Button 
          onClick={toggleMenu} 
          variant="ghost" 
          size="icon" 
          className="h-14 w-14 rounded-full bg-background/50 backdrop-blur-sm transition-transform duration-300 hover:scale-110 hover:rotate-90"
        >
          {isOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
          <span className="sr-only">{isOpen ? 'Close menu' : 'Open menu'}</span>
        </Button>
      </header>

      {/* Mobile Menu */}
      {isOpen && (
        <div 
            className="fixed inset-0 z-40 h-screen w-screen bg-background/95 backdrop-blur-xl flex items-center justify-center"
            onClick={() => setIsOpen(false)}
        >
            <nav className="flex flex-col items-center justify-center h-full space-y-6">
                {NAV_LINKS.map((link, index) => (
                    <Link
                        key={link.id}
                        href={`#${link.id}`}
                        className={cn(
                            'menu-item-animation text-4xl md:text-5xl font-bold transition-all duration-300 hover:scale-105',
                            activeId === link.id ? 'animated-gradient-text' : 'text-foreground hover:text-primary'
                        )}
                        style={{ animationDelay: `${index * 100}ms` }}
                        onClick={() => setIsOpen(false)}
                    >
                        {link.label}
                    </Link>
                ))}
            </nav>
        </div>
      )}
    </>
  );
}
