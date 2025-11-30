
'use client';
import { StatsCard } from './stats-card';
import { AnimatedCounter } from '@/components/ui/animated-counter';
import { Trophy, Globe, Italic } from 'lucide-react';
import { Button } from '../button';
import { MUSIC_PLATFORM_LINKS } from '@/lib/data';
import Image from 'next/image';
import { cn } from '@/lib/utils';

const StatItem = ({ icon: Icon, value, label }: { icon: React.ElementType, value: number, label: string }) => (
    <div className="text-center bg-black/20 p-4 rounded-lg">
      <Icon className="mx-auto w-6 h-6 text-primary mb-2" />
      <div className="text-2xl font-bold text-white">
        <AnimatedCounter from={0} to={value} />
      </div>
      <p className="text-xs text-muted-foreground">{label}</p>
    </div>
);

export function AppleMusicCard() {
  const appleMusicLink = MUSIC_PLATFORM_LINKS.find(p => p.name === 'Apple Music');
  return (
    <StatsCard 
        iconUrl="https://res.cloudinary.com/da5j0zjok/image/upload/v1764345023/Apple_Music_Icon_13_ci6kxs.jpg" 
        title="Apple Music"
    >
        <div className="flex flex-col h-full justify-between">
            <div className="grid grid-cols-3 gap-2">
                <StatItem icon={Trophy} value={2} label="Charts" />
                <StatItem icon={Globe} value={2} label="Countries" />
                <StatItem icon={Italic} value={5} label="iTunes Charts" />
            </div>
             {appleMusicLink && (
                <div className="mt-4">
                    <Button size="sm" asChild className={cn("w-full animate-button-glow")}>
                        <a href={appleMusicLink.url} target='_blank' rel="noopener noreferrer">
                             <Image src={appleMusicLink.iconUrl} alt={appleMusicLink.name} width={16} height={16} />
                            Follow @bignyagz
                        </a>
                    </Button>
                </div>
            )}
        </div>
    </StatsCard>
  );
}
