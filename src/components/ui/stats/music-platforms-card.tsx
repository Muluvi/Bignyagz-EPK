
'use client';
import { StatsCard } from './stats-card';
import { AnimatedCounter } from '@/components/ui/animated-counter';
import { BarChart, Users, Star, ListMusic, Music2, Trophy, Globe, Italic, PlayCircle, Heart, Share2 } from 'lucide-react';
import { FEATURED_PLAYLISTS } from '@/lib/streaming';
import Image from 'next/image';
import { ScrollReveal } from '@/components/ui/scroll-reveal';
import { AudienceList } from '../audience-list';
import { Separator } from '../separator';


const StatItem = ({ icon: Icon, value, label, format = 'short' }: { icon: React.ElementType, value: number, label: string, format?: 'short' | 'default' }) => (
    <div className="text-center">
      <Icon className="mx-auto w-5 h-5 text-primary mb-2" />
      <div className="text-xl font-bold text-white">
        <AnimatedCounter from={0} to={value} format={format} />
      </div>
      <p className="text-[10px] text-muted-foreground">{label}</p>
    </div>
);

const PlatformStats = ({ title, iconUrl, children }: { title: string, iconUrl: string, children: React.ReactNode }) => (
    <div>
        <div className="flex items-center gap-2 mb-3">
            <Image src={iconUrl} alt={`${title} logo`} width={20} height={20} className="object-contain" />
            <h4 className="font-semibold text-sm text-foreground/90">{title}</h4>
        </div>
        <div className="grid grid-cols-3 gap-2 p-3 rounded-lg bg-black/20">
            {children}
        </div>
    </div>
);

export function MusicPlatformsCard() {
    return (
        <StatsCard iconUrl="https://res.cloudinary.com/da5j0zjok/image/upload/v1764344747/Spotify_Primary_Logo_RGB_Green_hpueq3.png" title="Streaming & Music">
            <div className="space-y-6">
                {/* Spotify */}
                <div>
                    <div className="flex items-center gap-2 mb-3">
                       <Image src="https://res.cloudinary.com/da5j0zjok/image/upload/v1764344747/Spotify_Primary_Logo_RGB_Green_hpueq3.png" alt="Spotify logo" width={24} height={24} className="object-contain" />
                       <h4 className="font-semibold text-md text-foreground/90">Spotify</h4>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-center p-3 rounded-lg bg-black/20">
                        <StatItem icon={Users} value={171000} label="Total Streams" />
                        <StatItem icon={BarChart} value={3573} label="Monthly Listeners" />
                        <StatItem icon={Star} value={333} label="Followers" />
                        <StatItem icon={ListMusic} value={29} label="Playlists" />
                    </div>
                     <div className="mt-4">
                        <h4 className="text-xs font-semibold text-foreground/80 mb-2 text-center">Featured Playlists</h4>
                        <div className="grid grid-cols-4 gap-1.5">
                            {FEATURED_PLAYLISTS.slice(0, 4).map((playlist, index) => (
                                <ScrollReveal key={playlist.name} style={{ animationDelay: `${index * 100}ms`}}>
                                <a href={playlist.url} target="_blank" rel="noopener noreferrer" className="block group">
                                    <div className="aspect-square relative rounded-md overflow-hidden">
                                        <Image src={playlist.artwork} alt={playlist.name} fill className="object-cover transition-transform duration-300 group-hover:scale-105" sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, 25vw"/>
                                        <div className="absolute inset-0 bg-black/50" />
                                    </div>
                                </a>
                                </ScrollReveal>
                            ))}
                        </div>
                    </div>
                </div>

                <Separator />
                
                {/* Other Platforms */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    <div>
                        <div className="flex items-center gap-2 mb-3">
                           <Image src="https://res.cloudinary.com/da5j0zjok/image/upload/v1764356010/shazam-seeklogo_xc7ahw.png" alt="Shazam logo" width={20} height={20} className="object-contain" />
                           <h4 className="font-semibold text-sm text-foreground/90">Shazam</h4>
                        </div>
                        <div className="p-3 rounded-lg bg-black/20 space-y-3">
                             <StatItem icon={Music2} value={3400} label="Total Shazams" />
                             <AudienceList />
                        </div>
                    </div>

                    <div className="space-y-4">
                        <PlatformStats title="Apple Music" iconUrl="https://res.cloudinary.com/da5j0zjok/image/upload/v1764345023/Apple_Music_Symbol_5_s2idxq.png">
                            <StatItem icon={Trophy} value={2} label="Charts" format="default" />
                            <StatItem icon={Globe} value={2} label="Countries" format="default" />
                            <StatItem icon={Italic} value={5} label="iTunes Charts" format="default"/>
                        </PlatformStats>

                         <PlatformStats title="SoundCloud" iconUrl="https://res.cloudinary.com/da5j0zjok/image/upload/v1763657618/6862469207e5d6b29127bc31_791ac3ab0dddebdbe93c67a87e9cdd28_cloudmark-white-transparent_fs4zcw.png">
                            <StatItem icon={PlayCircle} value={10400} label="Streams" />
                            <StatItem icon={Heart} value={1200} label="Favorites" />
                            <StatItem icon={Share2} value={100} label="Reposts" />
                        </PlatformStats>
                    </div>
                </div>

            </div>
        </StatsCard>
    );
}
