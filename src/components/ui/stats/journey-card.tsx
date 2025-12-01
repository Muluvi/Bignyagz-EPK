
'use client';

import { Card } from '@/components/ui/card';
import type { Platform } from '@/lib/platforms';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import { AnimatedCounter } from '../animated-counter';

export function JourneyCard({ platform }: { platform: Platform }) {
  return (
    <a href={platform.link} target="_blank" rel="noopener noreferrer" className="block group">
      <Card
        className={cn(
          "glass-card h-full flex flex-col p-4 text-center items-center justify-center gap-3 transition-all duration-300 transform-gpu",
          "active:scale-95 group-hover:-translate-y-1 relative overflow-hidden"
        )}
        style={{ '--platform-color': platform.color } as React.CSSProperties}
      >
        <div 
            className="absolute -inset-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg"
            style={{
                background: `radial-gradient(circle at 50% 50%, ${platform.color}1A, transparent 50%)`,
                filter: 'blur(10px)'
            }}
        />

        <div className="relative w-16 h-16 animate-logo-pulse">
            <Image src={platform.logoUrl} alt={`${platform.name} logo`} width={64} height={64} className="object-contain" />
        </div>
        <div className="space-y-2">
          {platform.stats.map((stat, i) => (
            <div key={i}>
              <p 
                className="text-2xl font-bold tracking-tight"
                style={{ color: platform.color }}
              >
                {typeof stat.value === 'string' && stat.value.includes('%') ? <>{stat.value}</> : typeof stat.value === 'number' ? <AnimatedCounter from={0} to={stat.value} duration={1000} format="short" /> : <>{stat.value}</>}
              </p>
              <p className="text-xs text-foreground/60">{stat.label}</p>
            </div>
          ))}
        </div>
      </Card>
    </a>
  );
}
