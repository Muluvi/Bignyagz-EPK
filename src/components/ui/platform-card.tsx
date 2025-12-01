
'use client';

import { Card } from '@/components/ui/card';
import type { Platform } from '@/lib/platforms';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import { Users, BarChart, Music, Heart, Eye, ListMusic, Radio, Youtube } from 'lucide-react';
import React from 'react';

const statIcons: { [key: string]: React.ComponentType<{ className?: string }> } = {
  'Monthly Listeners': Users,
  'Followers': Users,
  'Popularity': BarChart,
  'Playlists': ListMusic,
  'Playlist Reach': Users,
  'Total Shazams': Music,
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
  'Total Plays': Radio,
  'Radio Stations': Radio,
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


function FlashingStat({ stat, index }: { stat: Platform['stats'][0], index: number }) {
  const StatIcon = statIcons[stat.label] || Music;
  const isStringValue = typeof stat.value === 'string' && isNaN(parseFloat(stat.value));

  return (
    <div className="flex items-center gap-3">
       <StatIcon className="w-4 h-4 text-white/50" />
       <div className="flex-1">
        {isStringValue ? (
            <p className="text-lg font-semibold text-white">{stat.value}</p>
        ) : (
            <p 
                className="text-2xl font-bold tracking-tight text-white font-mono animate-rapid-flash"
                style={{ animationDelay: `${index * 200}ms`}}
            >
                {stat.value}
                <span className="inline-block ml-1 animate-lightning" style={{ animationDelay: `${index * 200}ms`}}>⚡</span>
            </p>
        )}
        {stat.label && <p className="text-xs text-foreground/60">{stat.label}</p>}
       </div>
    </div>
  );
}


export function PlatformCard({ platform }: { platform: Platform }) {
  const CardContent = (
    <Card
        className={cn(
          "glass-card h-full flex p-4 gap-4 transition-all duration-300 transform-gpu",
          "relative overflow-hidden group",
           platform.link && "active:scale-95 group-hover:-translate-y-1"
        )}
        style={{ '--platform-color': platform.color } as React.CSSProperties}
      >
        <div 
            className={cn(
                "absolute inset-0 border-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300",
            )}
            style={{ borderColor: platform.color, boxShadow: `0 0 20px ${platform.color}66`}}
        />

        <div className="relative flex-shrink-0 w-20 h-20 self-center">
            <div 
                className="absolute inset-0 rounded-full"
                style={{ backgroundColor: platform.color, filter: 'blur(20px)', opacity: 0.3 }}
            />
            {platform.logoUrl ? (
                <Image src={platform.logoUrl} alt={`${platform.name} logo`} width={80} height={80} className="relative z-10 object-contain w-full h-full p-2" />
            ) : (
                <div className="relative z-10 w-full h-full flex items-center justify-center">
                    <RadioWaveIcon className="w-12 h-12" style={{ color: platform.color }} />
                </div>
            )}
        </div>

        <div className="flex-1 space-y-3">
          <p className="font-bold text-lg">{platform.name}</p>
          <div className="space-y-4">
            {platform.stats.map((stat, i) => (
                <FlashingStat key={i} stat={stat} index={i} />
            ))}
          </div>
        </div>
      </Card>
  );

  return platform.link ? (
    <a href={platform.link} target="_blank" rel="noopener noreferrer" className="block">
      {CardContent}
    </a>
  ) : (
    CardContent
  );
}
