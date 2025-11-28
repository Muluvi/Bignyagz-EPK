
'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { ASSETS } from '@/lib/assets';
import { ChevronUp } from 'lucide-react';
import { cn } from '@/lib/utils';

function SwipeUpIndicator() {
    return (
        <a href="#about" aria-label="Scroll down" className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20">
            <div className="w-10 h-16 rounded-full border-2 border-white/30 flex items-center justify-center animate-[pulse-subtle_2s_ease-in-out_infinite] transition-transform active:scale-90">
                <ChevronUp className="w-8 h-8 text-white" />
            </div>
        </a>
    );
}

export default function HeroSection() {
    const [revealed, setRevealed] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const heroImage = ASSETS.images.hero[0];
    const logoImage = 'https://res.cloudinary.com/da5j0zjok/image/upload/v1764281124/14d12c_85615abeb9ab4307ac5ddde2718228c4_mv2_2_rvyylr.png';

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 10 && !scrolled) {
                if (navigator.vibrate) {
                    navigator.vibrate(50);
                }
                setScrolled(true);
            } else if (window.scrollY <= 10 && scrolled) {
                setScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, [scrolled]);

    return (
        <section 
            id="home" 
            className="relative h-[100svh] w-full flex flex-col items-center justify-center text-center overflow-hidden"
            onClick={() => !revealed && setRevealed(true)}
            aria-label="Hero Section, Tap to reveal logo"
        >
            <div className="absolute inset-0 w-full h-full animate-[blur-in_1.5s_ease-out_forwards]">
                <div 
                    className="w-full h-full parallax-bg"
                    style={{ 
                        backgroundImage: `url(${heroImage.url})`,
                        backgroundPosition: 'center 30%',
                    }}
                />
            </div>
            
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />

            <div className="relative z-10 flex flex-col items-center justify-center h-full w-full p-4">
                <div 
                    className={cn(
                        "transition-all duration-700 ease-out",
                        revealed ? "opacity-100 scale-100" : "opacity-0 scale-90"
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
                    <h1 className="font-headline text-2xl font-bold uppercase text-white" style={{ letterSpacing: '0.1em', textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>
                        The Architect of Sound
                    </h1>
                    <p className="mt-2 text-sm text-white/80 uppercase font-light" style={{ letterSpacing: '0.15em', textShadow: '0 2px 8px rgba(0,0,0,0.5)' }}>
                        Afro-Electronic House • Nairobi
                    </p>
                </div>

                {!revealed && (
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="rounded-full bg-white/20 backdrop-blur-sm p-4 animate-ping-slow">
                            <p className="font-semibold text-white">Tap to Enter</p>
                        </div>
                    </div>
                )}
            </div>
            
            {revealed && <SwipeUpIndicator />}
        </section>
    );
}

// Add a simple ping animation for the 'Tap to Enter' prompt
const styles = `
@keyframes ping-slow {
    75%, 100% {
        transform: scale(1.2);
        opacity: 0;
    }
}
.animate-ping-slow {
    animation: ping-slow 2s cubic-bezier(0, 0, 0.2, 1) infinite;
}
`;
const styleSheet = typeof window !== 'undefined' ? document.createElement("style") : null;
if (styleSheet) {
    styleSheet.innerText = styles;
    document.head.appendChild(styleSheet);
}
