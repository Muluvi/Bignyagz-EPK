
'use client';

import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import HeroCarousel from '@/components/ui/hero-carousel';
import { ParticleOverlay } from '@/components/ui/particle-overlay';
import { ChevronDown } from 'lucide-react';

function SubtleScrollIndicator() {
  return (
    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 hidden md:block">
      <div className="animate-bounce">
        <ChevronDown className="w-8 h-8 text-white/50" />
      </div>
    </div>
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
                <ParticleOverlay />
            </div>
            
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />

            <div className={cn(
                "relative z-10 w-full p-4 pb-[10vh] text-center",
                isMounted ? 'opacity-100' : 'opacity-0'
            )}>
                 <div className="animate-stagger-in">
                    <h1 
                        className="font-headline text-5xl md:text-6xl font-bold uppercase text-gradient tracking-widest"
                        style={{ textShadow: '0 4px 20px rgba(0,0,0,0.8)' }}
                    >
                        BIG NYAGZ
                    </h1>
                 </div>
            </div>
            {isMounted && <SubtleScrollIndicator />}
        </section>
    );
}
