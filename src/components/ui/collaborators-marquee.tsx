
'use client';

import { LOGO_DATA } from '@/lib/logos';
import Image from 'next/image';
import { cn } from '@/lib/utils';

export function CollaboratorsMarquee() {
  const marqueeLogos = [...LOGO_DATA, ...LOGO_DATA];
  
  return (
    <div className="relative w-full overflow-hidden mask-image-lr py-4 bg-card/50 group">
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
        {marqueeLogos.map((logo, index) => (
          <div key={index} className="mx-12 flex-shrink-0 h-12 flex items-center justify-center">
            <div className={cn(
                "relative h-12 w-32 transition-all duration-300 transform-gpu",
                "grayscale opacity-60 hover:grayscale-0 hover:opacity-100 hover:scale-110",
                "hover:drop-shadow-[0_0_8px_var(--logo-color)]"
              )}
              style={{'--logo-color': logo.color || 'hsl(var(--primary))'} as React.CSSProperties}
            >
                {logo.imageUrl && (
                    <Image
                        src={logo.imageUrl}
                        alt={logo.name}
                        fill
                        className="object-contain"
                    />
                )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
