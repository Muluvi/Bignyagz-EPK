
'use client';

import type { SocialLink } from '@/lib/types';
import Image from 'next/image';
import { TiltCard } from '@/components/ui/tilt-card';
import { ExternalLink } from 'lucide-react';
import React from 'react';

function MarqueeCard({ item }: { item: SocialLink }) {
    return (
        <TiltCard
            as="a"
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex flex-col items-center justify-center gap-2 rounded-xl glass-card p-4 mx-4 w-40 h-40 flex-shrink-0"
            style={{ '--platform-color': item.color || 'hsl(var(--primary))' } as React.CSSProperties}
        >
            <div 
              className="absolute inset-0 rounded-xl transition-all duration-300 opacity-0 group-hover:opacity-100"
              style={{
                boxShadow: `0 0 30px -5px var(--platform-color)`
              }} 
            />
            <div className="relative w-20 h-20 transition-transform duration-300 group-hover:scale-110">
                <Image
                    src={item.iconUrl || ''}
                    alt={`${item.name} logo`}
                    fill
                    className="object-contain"
                    unoptimized
                />
            </div>
            <h3 className="font-headline text-base font-bold text-white text-center">{item.name}</h3>
            <div className="absolute top-2 right-2 text-white/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <ExternalLink className="w-3 h-3" />
            </div>
        </TiltCard>
    );
}


export function PlatformMarquee({ items }: { items: SocialLink[] }) {
  const marqueeItems = [...items, ...items];
  
  return (
    <div className="relative w-full overflow-hidden mask-image-lr py-4 h-48 flex items-center">
      <div className="flex w-max animate-marquee-fast">
        {marqueeItems.map((item, index) => (
          <MarqueeCard key={`${item.name}-${index}`} item={item} />
        ))}
      </div>
    </div>
  );
}
