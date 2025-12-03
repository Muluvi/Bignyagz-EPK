
'use client';

import { Card } from '@/components/ui/card';
import type { Platform } from '@/lib/platforms';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import { Users, BarChart, Music, Heart, Eye, ListMusic, Mic, Youtube, Star, Tv } from 'lucide-react';
import React from 'react';

const RadioWaveIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 12h2" />
        <path d="M8 12h2" />
        <path d="M13 12h2" />
        <path d="M18 12h2" />
        <path d="M5.5 12a6.5 6.5 0 0 1 13 0" />
    </svg>
);

export function PlatformCard({ platform }: { platform: Platform }) {

  const CardContent = (
    <div className="h-full flex flex-col justify-center text-center">
        <div 
            className={cn(
                "absolute -top-1/4 -right-1/4 w-1/2 h-1/2 rounded-full opacity-10 transition-all duration-500 group-hover:opacity-20 group-hover:scale-150",
            )}
            style={{ 
                backgroundColor: platform.color, 
                background: `radial-gradient(circle, ${platform.color} 0%, transparent 70%)`
            }}
        />
        {platform.link &&  <div 
            className="absolute inset-0 animate-shimmer"
            style={{ background: `linear-gradient(110deg, transparent 20%, ${platform.color}33 50%, transparent 80%)`, backgroundSize: '200% 100%'}}
        />}

        <div className="flex flex-col items-center gap-4">
            <div className="relative flex-shrink-0 w-24 h-16 transition-transform duration-300 group-hover:scale-110">
                {platform.logoUrl ? (
                    <Image 
                        src={platform.logoUrl} 
                        alt={`${platform.name} logo`} 
                        fill
                        className="relative z-10 object-contain"
                        sizes="(max-width: 768px) 20vw, 10vw"
                    />
                ) : (
                    <div className="relative z-10 w-full h-full flex items-center justify-center rounded-lg bg-black/20">
                        <RadioWaveIcon className="w-8 h-8" style={{ color: platform.color }} />
                    </div>
                )}
            </div>
            <p className="font-bold text-xl font-headline text-white">{platform.name}</p>
        </div>

        {['streaming', 'video'].includes(platform.type) && platform.link && (
            <div className="mt-auto pt-4 text-center">
                <a href={platform.link} target="_blank" rel="noopener noreferrer" className="text-xs text-primary/80 group-hover:text-primary transition-colors hover:underline">
                    Jam to Big Nyagz on {platform.name}
                </a>
            </div>
        )}
    </div>
  );

  return (
     <Card
        className={cn(
          "glass-card h-full flex flex-col p-6 gap-4 transition-all duration-300 transform-gpu",
          "relative overflow-hidden group w-full min-h-[200px]",
           platform.link && "active:scale-[0.98] animate-border-glow"
        )}
        style={{ '--platform-color': platform.color } as React.CSSProperties}
      >
        {CardContent}
      </Card>
  );
}
