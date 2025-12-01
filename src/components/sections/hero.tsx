
'use client';

import { useState, useEffect } from 'react';
import { ChevronUp } from 'lucide-react';
import { cn } from '@/lib/utils';
import HeroCarousel from '@/components/ui/hero-carousel';

function SwipeUpIndicator() {
    return (
        <a href="#about" aria-label="Scroll to about section" className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20">
            <div className="w-10 h-16 rounded-full border-2 border-white/30 flex items-center justify-center animate-pulse-subtle transition-transform active:scale-90">
                <ChevronUp className="w-8 h-8 text-white" />
            </div>
        </a>
    );
}

export default function HeroSection() {
    const [isMounted, setIsMounted] = useState(false);
    
    useEffect(() => {
        setIsMounted(true);
        const handleScroll = () => {
            if (window.scrollY > 10) {
                if (typeof navigator !== 'undefined' && navigator.vibrate) {
                    navigator.vibrate(50);
                }
                window.removeEventListener('scroll', handleScroll);
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    return (
        <section 
            id="home" 
            className="relative h-[100svh] w-full flex flex-col items-center justify-end text-center overflow-hidden"
            aria-label="Hero Section"
        >
            <div className="absolute inset-0 w-full h-full">
                <HeroCarousel />
            </div>
            
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />

            <div className={cn(
                "relative z-10 w-full p-4 pb-32 transition-all duration-1000",
                isMounted ? 'opacity-100' : 'opacity-0'
            )}>
                 <div className="animate-stagger-in">
                    <h1 
                        className="font-headline text-5xl font-bold uppercase text-white tracking-widest text-shadow"
                    >
                        BIG NYAGZ
                    </h1>
                     <p 
                        className="text-lg text-primary tracking-[0.2em] uppercase mt-2"
                        style={{ animationDelay: '200ms' }}
                    >
                        The Architect of Sound
                    </p>
                 </div>
            </div>
            
            {isMounted && <SwipeUpIndicator />}
        </section>
    );
}
