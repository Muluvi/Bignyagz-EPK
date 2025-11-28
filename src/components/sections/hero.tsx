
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
    const logoImage = 'https://res.cloudinary.com/da5j0zjok/image/upload/v1764281124/14d12c_85615abeb9ab4307ac5ddde2718228c4_mv2_2_rvyylr.png';
    const [logoVisible, setLogoVisible] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setLogoVisible(true), 300);
        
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
            className="relative h-[100svh] w-full flex flex-col items-center justify-center text-center overflow-hidden"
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

            <div className="relative z-10 flex flex-col items-center justify-center h-full w-full p-4">
                <div 
                    className={cn(
                        "transition-all duration-1000 ease-out",
                        logoVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                    )}
                >
                    <div className="relative w-48 h-24 mb-4">
                        <Image
                            src={logoImage}
                            alt="Big Nyagz Logo"
                            fill
                            className="object-contain"
                            priority
                        />
                    </div>
                    <h1 className="font-headline text-2xl font-bold uppercase text-white tracking-wider text-shadow">
                        The Architect of Sound
                    </h1>
                    <p className="mt-2 text-sm text-white/80 uppercase font-light tracking-widest text-shadow">
                        Afro-Electronic House • Nairobi
                    </p>
                </div>
            </div>
            
            <SwipeUpIndicator />
        </section>
    );
}
