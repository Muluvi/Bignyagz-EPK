
'use client';
import { StatsCard } from './stats-card';
import { AnimatedCounter } from '@/components/ui/animated-counter';
import { BarChart, Users, Star, ListMusic } from 'lucide-react';
import { FEATURED_PLAYLISTS } from '@/lib/streaming';
import Image from 'next/image';
import { ScrollReveal } from '@/components/ui/scroll-reveal';
import { Button } from '../button';
import { MUSIC_PLATFORM_LINKS } from '@/lib/data';
import { cn } from '@/lib/utils';

const StatItem = ({ icon: Icon, value, label, from = 0 }: { icon: React.ElementType, value: number, label: string, from?: number }) => (
    <div className="text-center bg-black/20 p-3 rounded-lg">
      <Icon className="mx-auto w-6 h-6 text-primary mb-2" />
      <div className="text-2xl font-bold text-white">
        <AnimatedCounter from={from} to={value} />
      </div>
      <p className="text-xs text-muted-foreground">{label}</p>
    </div>
  );

export function SpotifyCard() {
    const spotifyLink = MUSIC_PLATFORM_LINKS.find(p => p.name === 'Spotify');
    return (
        <StatsCard iconUrl="https://res.cloudinary.com/da5j0zjok/image/upload/v1764344747/Spotify_Full_Logo_RGB_White_nsm8yk.png" title="Spotify">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <StatItem icon={Users} value={171000} label="Total Streams" />
                <StatItem icon={BarChart} value={3573} label="Monthly Listeners" />
                <StatItem icon={Star} value={333} label="Followers" />
                <StatItem icon={ListMusic} value={29} label="Playlists" />
            </div>
            
            <div className="mt-4">
                <h4 className="text-sm font-semibold text-foreground/80 mb-3 text-center">Featured Playlists</h4>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
                    {FEATURED_PLAYLISTS.slice(0, 4).map((playlist, index) => (
                        <ScrollReveal key={playlist.name} style={{ animationDelay: `${index * 100}ms`}}>
                        <a href={playlist.url} target="_blank" rel="noopener noreferrer" className="block group">
                            <div className="aspect-square relative rounded-md overflow-hidden">
                                <Image src={playlist.artwork} alt={playlist.name} fill className="object-cover transition-transform duration-300 group-hover:scale-105" sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, 25vw"/>
                                <div className="absolute inset-0 bg-black/50" />
                                <p className="absolute bottom-2 left-2 text-xs font-bold text-white">{playlist.name}</p>
                            </div>
                        </a>
                        </ScrollReveal>
                    ))}
                </div>
            </div>
            {spotifyLink && (
                 <div className="mt-6">
                    <Button size="sm" asChild className={cn("w-full animate-button-glow")}>
                        <a href={spotifyLink.url} target='_blank' rel="noopener noreferrer">
                             <Image src={spotifyLink.iconUrl} alt={spotifyLink.name} width={16} height={16} />
                            Follow @bignyagz
                        </a>
                    </Button>
                </div>
            )}
        </StatsCard>
    );
}
