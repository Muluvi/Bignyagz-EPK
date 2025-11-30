
'use client';
import { StatsCard } from './stats-card';
import { AnimatedCounter } from '@/components/ui/animated-counter';
import { Video, Heart, MessageSquare, Radio, BarChart3, Users } from 'lucide-react';
import { Button } from '../button';
import { Separator } from '../separator';
import Image from 'next/image';
import { MUSIC_PLATFORM_LINKS, SOCIAL_MEDIA_LINKS } from '@/lib/data';

const StatItem = ({ icon: Icon, value, label, format = 'short' }: { icon: React.ElementType, value: number, label: string, format?: 'short' | 'default' }) => (
    <div className="text-center p-2 rounded-lg bg-black/20 flex-1">
      <Icon className="mx-auto w-5 h-5 text-primary mb-1" />
      <div className="text-lg font-bold text-white">
        <AnimatedCounter from={0} to={value} format={format} />
      </div>
      <p className="text-[10px] text-muted-foreground whitespace-nowrap">{label}</p>
    </div>
);

const LinkCard = ({ logoUrl, title, text, buttonText, url, followers }: { logoUrl: string, title: string, text: string, buttonText: string, url: string, followers?: number }) => (
    <div className="flex flex-col items-center justify-center text-center h-full bg-black/20 rounded-lg p-4">
        <div className="relative w-8 h-8 mb-2">
            <Image src={logoUrl} alt={`${title} logo`} fill className="object-contain" />
        </div>
        <h4 className="font-semibold text-sm mb-1">{title}</h4>
        <p className="text-xs text-muted-foreground mb-3 flex-grow">{text}</p>
        {followers && (
          <div className="flex items-center gap-2 mb-3">
            <Users className="w-4 h-4 text-primary" />
            <div className="text-sm font-bold text-white">
              <AnimatedCounter from={0} to={followers} format="default" />
            </div>
             <p className="text-xs text-muted-foreground">Followers</p>
          </div>
        )}
        <Button size="sm" asChild>
            <a href={url} target='_blank' rel="noopener noreferrer">
                {buttonText}
            </a>
        </Button>
    </div>
)

export function SocialPlatformsCard() {
  const mixcloud = MUSIC_PLATFORM_LINKS.find(p => p.name === 'Mixcloud');
  const twitter = SOCIAL_MEDIA_LINKS.find(p => p.name === 'X');

  return (
    <StatsCard iconUrl="https://res.cloudinary.com/da5j0zjok/image/upload/v1763590396/Instagram_Symbol_Alternative_16_bgnyld.png" title="Social & Broadcast">
        <div className="flex flex-col h-full space-y-4">

            {/* TikTok */}
            <div>
                <div className="flex items-center gap-2 mb-3">
                    <Image src="https://res.cloudinary.com/da5j0zjok/image/upload/v1763657294/TikTok-logo-CMYK-Tag_ddny1w.png" alt="TikTok logo" width={20} height={20} className="object-contain" />
                    <h4 className="font-semibold text-sm text-foreground/90">TikTok</h4>
                </div>
                <div className="flex items-center justify-around gap-2 p-3 rounded-lg bg-black/20">
                     <div className="text-center">
                         <Video className="mx-auto w-8 h-8 text-primary mb-1 opacity-80" />
                         <div className="text-2xl font-bold text-white">
                            <AnimatedCounter from={0} to={100000} format="short" />
                         </div>
                         <p className="text-xs text-muted-foreground">Total Views</p>
                    </div>
                    <div className="h-16 w-px bg-border"></div>
                    <div className="flex flex-col gap-2">
                        <StatItem icon={Heart} value={8800} label="Followers" />
                        <StatItem icon={MessageSquare} value={4900000} label="Video Views" />
                    </div>
                </div>
            </div>

            {/* Radio */}
            <div>
                <div className="flex items-center gap-2 mb-3">
                    <div className="w-5 h-5 flex items-center justify-center">
                        <Radio className="w-5 h-5 text-primary/80" />
                    </div>
                    <h4 className="font-semibold text-sm text-foreground/90">Radio Play</h4>
                </div>
                <div className="flex gap-2">
                    <StatItem icon={Radio} value={306000} label="Total Spins" />
                    <StatItem icon={BarChart3} value={10} label="Stations" format="default" />
                </div>
            </div>

            <Separator />

            {/* Links */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-grow">
                {mixcloud && (
                    <LinkCard
                        logoUrl={mixcloud.iconUrl}
                        title="Mixcloud"
                        text="Explore exclusive DJ sets"
                        buttonText="Listen Now"
                        url={mixcloud.url}
                        followers={200}
                    />
                )}
                {twitter && (
                    <LinkCard
                        logoUrl={twitter.iconUrl}
                        title="X"
                        text="Join the conversation"
                        buttonText="Tweet @bignyagz"
                        url={twitter.url}
                        followers={2204}
                    />
                )}
            </div>
        </div>
    </StatsCard>
  );
}
