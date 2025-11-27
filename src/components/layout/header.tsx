'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '@/lib/data';
import { useScrollSpy } from '@/hooks/use-scroll-spy';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const sectionIds = NAV_LINKS.map((link) => link.id);
  const activeId = useScrollSpy(sectionIds, { rootMargin: '-50% 0px -50% 0px' });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled || isOpen ? 'bg-background/80 backdrop-blur-lg border-b border-border/50' : 'bg-transparent'
      )}
    >
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        <Link href="#hero" className="font-headline text-2xl font-bold text-primary transition-transform hover:scale-105">
          BIG NYAGZ
        </Link>

        <nav className="hidden md:flex items-center space-x-6">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.id}
              href={`#${link.id}`}
              className={cn(
                'text-sm font-medium transition-colors hover:text-primary',
                activeId === link.id ? 'text-primary' : 'text-muted-foreground'
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Button asChild className="hidden md:inline-flex" variant="outline" size="sm">
            <Link href="#contact">Contact</Link>
        </Button>

        <div className="md:hidden">
          <Button onClick={toggleMenu} variant="ghost" size="icon">
            <Menu className="h-6 w-6" />
            <span className="sr-only">Open menu</span>
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 h-screen bg-background/95 backdrop-blur-xl">
            <div className="container mx-auto flex flex-col items-center justify-center h-full space-y-8 px-4">
                <Button onClick={toggleMenu} variant="ghost" size="icon" className="absolute top-6 right-4">
                    <X className="h-6 w-6" />
                    <span className="sr-only">Close menu</span>
                </Button>
                {NAV_LINKS.map((link) => (
                <Link
                    key={link.id}
                    href={`#${link.id}`}
                    className="text-2xl font-medium transition-colors hover:text-primary"
                    onClick={() => setIsOpen(false)}
                >
                    {link.label}
                </Link>
                ))}
                 <Button asChild className="mt-8" variant="outline" size="lg" onClick={() => setIsOpen(false)}>
                    <Link href="#contact">Contact</Link>
                </Button>
            </div>
        </div>
      )}
    </header>
  );
}
