
'use client';

import { LOGO_DATA } from '@/lib/logos';
import Image from 'next/image';

export function CollaboratorsMarquee() {
  const marqueeLogos = [...LOGO_DATA, ...LOGO_DATA];
  
  return (
    <div className="relative w-full overflow-hidden mask-image-lr py-4 bg-card/50">
      <div className="flex w-max animate-marquee">
        {marqueeLogos.map((logo, index) => (
          <div key={index} className="mx-12 flex-shrink-0 h-12 flex items-center justify-center">
            <div className="relative h-10 w-28 filter grayscale brightness-150 contrast-50 hover:grayscale-0 hover:brightness-100 hover:contrast-100 transition-all duration-300">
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
