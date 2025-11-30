
'use client';
import { StatsCard } from './stats-card';
import { AnimatedCounter } from '@/components/ui/animated-counter';
import { PlayCircle, Heart, Share2 } from 'lucide-react';
import { Button } from '../button';
import { MUSIC_PLATFORM_LINKS } from '@/lib/data';
import Image from 'next/image';
import { cn } from '@/lib/utils';

const StatItem = ({ icon: Icon, value, label }: { icon: React.ElementType, value: number, label: string }) => (
    <div className="text-center bg-black/20 p-2 rounded-lg flex-1">
      <Icon className="mx-auto w-4 h-4 text-primary mb-1" />
      <div className="text-base font-bold text-white">
        <AnimatedCounter from={0} to={value} format="short" />
      </div>
      <p className="text-[10px] text-muted-foreground">{label}</p>
    </div>
);

export function SoundcloudCard() {
  const soundcloudLink = MUSIC_PLATFORM_LINKS.find(p => p.name === 'SoundCloud');
  return (
    <StatsCard 
        iconUrl="https://res.cloudinary.com/da5j0zjok/image/upload/v1763657618/6862469207e5d6b29127bc31_791ac3ab0dddebdbe93c67a87e9cdd28_cloudmark-white-transparent_fs4zcw.png" 
        title="Soundcloud"
    >
      <div className="flex flex-col h-full justify-between">
        <div className="flex gap-2">
            <StatItem icon={PlayCircle} value={10400} label="Streams" />
            <StatItem icon={Heart} value={1200} label="Favorites" />
            <StatItem icon={Share2} value={100} label="Reposts" />
        </div>
        {soundcloudLink && (
            <div className="mt-4">
                <Button size="sm" asChild className={cn("w-full animate-button-glow")}>
                    <a href={soundcloudLink.url} target='_blank' rel="noopener noreferrer">
                         <Image src={soundcloudLink.iconUrl} alt={soundcloudLink.name} width={16} height={16} />
                        Follow @bignyagz
                    </a>
                </Button>
            </div>
        )}
      </div>
    </StatsCard>
  );
}
