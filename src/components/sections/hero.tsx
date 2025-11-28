
'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { ASSETS } from '@/lib/assets';
import { ChevronUp } from 'lucide-react';
import { cn } from '@/lib/utils';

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
    const heroImage = ASSETS.images.hero[0];
    const [textVisible, setTextVisible] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setTextVisible(true), 300);
        
        const handleScroll = () => {
            if (window.scrollY > 10) {
                if (navigator.vibrate) {
                    navigator.vibrate(50);
                }
                window.removeEventListener('scroll', handleScroll);
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });

        return () => {
            clearTimeout(timer);
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    return (
        <section 
            id="home" 
            className="relative h-[100svh] w-full flex flex-col items-center justify-end text-center overflow-hidden"
            aria-label="Hero Section"
        >
            <div className="absolute inset-0 w-full h-full parallax-bg">
                <div className="relative w-full h-full animate-blur-in">
                    <Image
                        src={heroImage.url}
                        alt={heroImage.alt}
                        fill
                        className="object-cover"
                        style={{ objectPosition: 'center 30%'}}
                        priority
                        sizes="100vw"
                    />
                </div>
            </div>
            
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />

            <div className="relative z-10 w-full p-4 pb-32">
                <h1 
                    className={cn(
                        "font-headline text-5xl font-bold uppercase text-white tracking-widest text-shadow transition-all duration-1000 ease-out",
                        textVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                    )}
                >
                    BIG NYAGZ
                </h1>
            </div>
            
            <SwipeUpIndicator />
        </section>
    );
}
