
'use client';

import { Card } from '@/components/ui/card';
import type { Platform } from '@/lib/platforms';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import { AnimatedCounter } from '@/components/ui/animated-counter';
import { Users, BarChart, Music, Heart, Eye, ListMusic, Mic, Youtube, Star, Tv } from 'lucide-react';
import React from 'react';

const statIcons: { [key: string]: React.ComponentType<{ className?: string }> } = {
  'Monthly Listeners': Users,
  'Followers': Heart,
  'Popularity': Star,
  'Playlists': ListMusic,
  'Playlist Reach': Users,
  'Total Shazams': Mic,
  'Top Track: Rejea': Music,
  'Charts': BarChart,
  'Countries': BarChart,
  'iTunes Charts': BarChart,
  'Views': Eye,
  'Likes': Heart,
  'Videos': Youtube,
  'Creator Reach': Users,
  'Streams': Music,
  'Favorites': Heart,
  'Engagement': BarChart,
  'Total Plays': Users,
  'Radio Stations': Tv,
  'DJ Mixes Available': ListMusic,
  'Live Sets & Recordings': Mic,
  'Video Content': Youtube,
  'Performances & Mixes': Music,
};


const RadioWaveIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 12h2" />
        <path d="M8 12h2" />
        <path d="M13 12h2" />
        <path d="M18 12h2" />
        <path d="M5.5 12a6.5 6.5 0 0 1 13 0" />
    </svg>
);


function StatItem({ stat, index }: { stat: Platform['stats'][0], index: number }) {
  const StatIcon = statIcons[stat.label] || Music;
  const isStringValue = typeof stat.value === 'string' && isNaN(parseFloat(stat.value.replace(/[^0-9.]/g, '')));
  const numberValue = typeof stat.value === 'string' ? parseFloat(stat.value.replace(/[^0-9.]/g, '')) : stat.value;

  return (
    <div className="flex items-center gap-3 p-2 rounded-md transition-colors duration-300 group-hover:bg-white/5">
       <StatIcon className="w-4 h-4 text-primary/80 flex-shrink-0" />
       <div className="flex-1 text-sm text-foreground/70">
        {stat.label && <span className="mr-1.5">{stat.label}:</span>}
        {isStringValue ? (
            <span className="font-semibold text-foreground/90">{stat.value}</span>
        ) : (
            <span className="font-bold tracking-tight text-primary font-headline">
                <AnimatedCounter from={0} to={numberValue} duration={1500 + index * 100} format={stat.value.toString().includes('K') || stat.value.toString().includes('M') ? 'short' : 'default'} />
                {stat.value.toString().includes('+') ? '+' : ''}
            </span>
        )}
       </div>
    </div>
  );
}


export function PlatformCard({ platform }: { platform: Platform }) {
  const CardContent = (
    <>
      <div 
          className={cn(
              "absolute -top-1/4 -right-1/4 w-1/2 h-1/2 rounded-full opacity-10 transition-all duration-500 group-hover:opacity-20 group-hover:scale-150",
          )}
          style={{ 
              backgroundColor: platform.color, 
              filter: 'blur(40px)',
              background: `radial-gradient(circle, ${platform.color} 0%, transparent 70%)`
          }}
      />
      {platform.link &&  <div 
          className="absolute inset-0 animate-shimmer"
          style={{ background: `linear-gradient(110deg, transparent 20%, ${platform.color}33 50%, transparent 80%)`, backgroundSize: '200% 100%'}}
      />}

      <div className="flex items-center gap-4">
          <div className="relative flex-shrink-0 w-12 h-12 transition-transform duration-300 group-hover:scale-110">
              {platform.logoUrl ? (
                  <Image src={platform.logoUrl} alt={`${platform.name} logo`} width={48} height={48} className="relative z-10 object-contain w-full h-full" />
              ) : (
                  <div className="relative z-10 w-full h-full flex items-center justify-center rounded-lg bg-black/20">
                      <RadioWaveIcon className="w-8 h-8" style={{ color: platform.color }} />
                  </div>
              )}
          </div>
          <p className="font-bold text-xl font-headline text-white">{platform.name}</p>
      </div>

      {platform.stats.length > 0 && (
        <div className="space-y-1 flex-grow">
          {platform.stats.map((stat, i) => (
              <StatItem key={i} stat={stat} index={i} />
          ))}
        </div>
      )}
      {['streaming', 'video'].includes(platform.type) && platform.link && (
          <div className="mt-auto pt-2 text-center">
              <p className="text-xs text-primary/80 group-hover:text-primary transition-colors">
                  Jam to Big Nyagz on {platform.name}
              </p>
          </div>
      )}
    </>
  );

  const cardContainer = (
     <Card
        className={cn(
          "glass-card h-full flex flex-col p-4 gap-4 transition-all duration-300 transform-gpu",
          "relative overflow-hidden group w-full",
           platform.link && "active:scale-[0.98] animate-border-glow"
        )}
        style={{ '--platform-color': platform.color } as React.CSSProperties}
      >
        {CardContent}
      </Card>
  )

  return platform.link ? (
    <a href={platform.link} target="_blank" rel="noopener noreferrer" className="block h-full">
      {cardContainer}
    </a>
  ) : (
    <div className="h-full">{cardContainer}</div>
  );
}
