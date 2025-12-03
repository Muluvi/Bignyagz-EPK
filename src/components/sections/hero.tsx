
'use client';

import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import HeroCarousel from '@/components/ui/hero-carousel';

function ScrollDownIndicator() {
    return (
        <a href="#about" aria-label="Scroll to about section" className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 group">
            <div className="w-8 h-12 rounded-full border-2 border-white/30 flex items-start justify-center pt-2 transition-transform active:scale-90 group-hover:border-white/50">
                <div className="w-1 h-2 rounded-full bg-white/50 animate-scroll-down" />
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
                "relative z-10 w-full p-4 pb-[10vh] text-center",
                isMounted ? 'opacity-100' : 'opacity-0'
            )}>
                 <div className="animate-stagger-in">
                    <h1 
                        className="font-headline text-5xl md:text-6xl font-bold uppercase text-white tracking-widest"
                        style={{ textShadow: '0 4px 15px rgba(0,0,0,0.5)' }}
                    >
                        BIG NYAGZ
                    </h1>
                 </div>
            </div>
            
            {isMounted && <ScrollDownIndicator />}
        </section>
    );
}
