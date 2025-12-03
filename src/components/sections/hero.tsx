
'use client';

import { useState, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import HeroCarousel from '@/components/ui/hero-carousel';

function SwipeUpIndicator() {
    return (
        <a href="#about" aria-label="Scroll to about section" className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20">
            <div className="w-10 h-16 rounded-full border-2 border-white/30 flex items-center justify-center animate-pulse-subtle transition-transform active:scale-90">
                <ChevronDown className="w-8 h-8 text-white" />
            </div>
        </a>
    );
}

export default function HeroSection() {
    const [isMounted, setIsMounted] = useState(false);
    
    useEffect(() => {
        setIsMounted(true);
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
                "relative z-10 w-full p-4 pb-32 text-center",
                isMounted ? 'opacity-100' : 'opacity-0'
            )}>
                 <div className="animate-stagger-in">
                    <h1 
                        className="font-headline text-6xl md:text-8xl font-bold uppercase text-white tracking-widest"
                        style={{ textShadow: '0 4px 15px rgba(0,0,0,0.5)' }}
                    >
                        BIG NYAGZ
                    </h1>
                    <p 
                        className="text-xl md:text-2xl text-primary tracking-[0.3em] uppercase mt-2 font-medium"
                        style={{ textShadow: '0 2px 8px hsl(var(--primary) / 0.5)' }}
                    >
                        The Architect of Sound
                    </p>
                 </div>
            </div>
            
            {isMounted && <SwipeUpIndicator />}
        </section>
    );
}
