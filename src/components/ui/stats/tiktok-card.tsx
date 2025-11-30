
'use client';
import { StatsCard } from './stats-card';
import { AnimatedCounter } from '@/components/ui/animated-counter';
import { Video, Heart, MessageSquare } from 'lucide-react';
import { Button } from '../button';
import { SOCIAL_MEDIA_LINKS } from '@/lib/data';
import Image from 'next/image';
import { cn } from '@/lib/utils';

const StatItem = ({ icon: Icon, value, label }: { icon: React.ElementType, value: number, label: string }) => (
    <div className="text-center bg-black/20 p-3 rounded-lg flex-1">
      <Icon className="mx-auto w-5 h-5 text-primary mb-1" />
      <div className="text-lg font-bold text-white">
        <AnimatedCounter from={0} to={value} format="short" />
      </div>
      <p className="text-xs text-muted-foreground whitespace-nowrap">{label}</p>
    </div>
);

export function TiktokCard() {
  const tiktokLink = SOCIAL_MEDIA_LINKS.find(p => p.name === 'TikTok');
  return (
    <StatsCard iconUrl="https://res.cloudinary.com/da5j0zjok/image/upload/v1763657294/TikTok-logo-CMYK-Tag_ddny1w.png" title="TikTok">
      <div className="flex flex-col h-full justify-between">
        <div className="flex-grow flex items-center justify-center">
            <div className="text-center">
                 <Video className="mx-auto w-10 h-10 text-primary mb-2 opacity-80" />
                 <div className="text-4xl font-bold text-white">
                    <AnimatedCounter from={0} to={100000} format="short" />
                 </div>
                 <p className="text-sm text-muted-foreground">Total Video Views</p>
            </div>
        </div>
        <div className="flex gap-2 mt-4">
            <StatItem icon={Heart} value={8800} label="Followers" />
            <StatItem icon={MessageSquare} value={4900000} label="Video Views" />
        </div>
        {tiktokLink && (
            <div className="mt-4">
                <Button size="sm" asChild className={cn("w-full animate-button-glow")}>
                    <a href={tiktokLink.url} target='_blank' rel="noopener noreferrer">
                         <Image src={tiktokLink.iconUrl} alt={tiktokLink.name} width={16} height={16} />
                        Follow @bignyagz
                    </a>
                </Button>
            </div>
        )}
      </div>
    </StatsCard>
  );
}
