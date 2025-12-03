
'use client';

import { LOGO_DATA } from '@/lib/logos';
import Image from 'next/image';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { useState, useEffect } from 'react';

export function CollaboratorsMarquee() {
  const marqueeLogos = [...LOGO_DATA, ...LOGO_DATA];
  const [animationStyles, setAnimationStyles] = useState<React.CSSProperties[]>([]);

  useEffect(() => {
    setAnimationStyles(marqueeLogos.map(() => ({
      animationDelay: `${Math.random() * 3}s`,
      animationDuration: `${2 + Math.random() * 2}s`
    })))
  }, []);
  
  if (animationStyles.length === 0) {
    return null; // Don't render until styles are generated on the client
  }

  return (
    <div className="relative w-full overflow-hidden mask-image-lr py-4 group">
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
        {marqueeLogos.map((logo, index) => (
           <div key={index} className="mx-8 flex-shrink-0 w-48 h-24 flex items-center justify-center">
             <TooltipProvider delayDuration={100}>
                <Tooltip>
                    <TooltipTrigger>
                        <div
                            className="relative group"
                        >
                            <div
                                className="absolute inset-[-2px] rounded-full animate-logo-pulse border-2 border-primary/0"
                                style={{
                                    background: `radial-gradient(circle at 50% 50%, ${logo.color || 'hsl(var(--primary))'}99, transparent 70%)`,
                                    filter: 'blur(15px)',
                                    borderColor: `${logo.color || 'hsl(var(--primary))'}33`,
                                    ...animationStyles[index],
                                }}
                            />
                            {logo.imageUrl && (
                              <Image
                                  src={logo.imageUrl}
                                  alt={logo.name}
                                  width={150}
                                  height={75}
                                  className="object-contain relative z-10 drop-shadow-[0_4px_8px_rgba(0,0,0,0.7)] transition-transform duration-300 group-hover:scale-110"
                              />
                            )}
                        </div>
                    </TooltipTrigger>
                    <TooltipContent className="bg-background/80 backdrop-blur-sm border-primary/20 text-foreground">
                        <p>{logo.name}</p>
                    </TooltipContent>
                </Tooltip>
            </TooltipProvider>
           </div>
        ))}
      </div>
    </div>
  );
}

    