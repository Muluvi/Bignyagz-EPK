
'use client';

import React from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { AnimatedCounter } from '../animated-counter';
import { Progress } from '../progress';
import { ArrowUp, Crown, Eye, Heart, ListMusic, MessageCircle, Play, Radio, RefreshCw, Share2, TrendingUp, UserPlus, Users, Music } from 'lucide-react';

type Stat = {
    label: string;
    value: number | string;
    suffix?: string;
    icon?: string;
};

type Track = {
    name: string;
    value?: number;
    percentage?: number;
};

type PlatformCardProps = {
    name: string;
    logo?: string | null;
    link: string | null;
    color: string;
    secondaryColor?: string;
    stats?: Stat[];
    tracks?: Track[];
    topVideos?: string[];
    engagement?: number;
    title?: string;
    subtitle?: string;
    isPresentationOnly?: boolean;
    isVisible: boolean;
};

const iconMap: { [key: string]: React.ElementType } = {
    Users, ListMusic, Heart, BarChart, TrendingUp, Eye, MessageCircle, Share2, Radio, RefreshCw, UserPlus, Music
};

const StatCardWrapper = ({ link, children, className, color, isInteractive }: { link: string | null, children: React.ReactNode, className?: string, color: string, isInteractive: boolean }) => {
    const Component = isInteractive ? 'a' : 'div';
    const componentProps = isInteractive ? {
        href: link || '#',
        target: "_blank",
        rel: "noopener noreferrer",
    } : {};

    return (
        <Component
            {...componentProps}
            className={cn(
                "group relative block p-4 md:p-6 rounded-xl overflow-hidden transition-all duration-300",
                "bg-card/60 border border-white/10 backdrop-blur-lg",
                "shadow-[0_8px_24px_rgba(0,0,0,0.3)]",
                isInteractive ? "transform hover:-translate-y-1 active:scale-[0.98] cursor-pointer" : "cursor-default",
                className
            )}
            style={{ '--platform-color': color } as React.CSSProperties}
        >
            <div className={cn("absolute inset-0 transition-all duration-300 opacity-0",
                isInteractive && "group-hover:opacity-100",
                "bg-gradient-to-br"
            )} style={{'--tw-gradient-from': `${color}1A`, '--tw-gradient-to': `${color}0D`} as React.CSSProperties}/>
            <div className="relative z-10 h-full">{children}</div>
            <div className={cn(
                "absolute -inset-px rounded-xl border-2 border-transparent transition-all duration-300",
                isInteractive && "group-hover:border-current opacity-0 group-hover:opacity-30"
            )} style={{ borderColor: color }}/>
        </StatCardWrapper>
    );
};

export const PlatformCard = (props: PlatformCardProps) => {
    const { name, logo, link, color, isVisible } = props;
    const isInteractive = link !== null;
    
    const renderContent = () => {
        switch (name) {
            case 'Spotify':
                return <SpotifyContent {...props} />;
            case 'Shazam':
                return <ShazamContent {...props} />;
            case 'TikTok':
                return <TikTokContent {...props} />;
            case 'Apple Music':
                return <AppleMusicContent {...props} />;
            case 'Radio Plays':
                return <RadioContent {...props} />;
            case 'SoundCloud':
                return <SoundCloudContent {...props} />;
            case 'Mixcloud':
                 return <PresentationContent {...props} icon={<Play className="w-10 h-10 text-white ml-1" />} />;
            case 'X':
                 return <PresentationContent {...props} />;
            default:
                return null;
        }
    };

    return (
        <StatCardWrapper link={link} color={color} isInteractive={isInteractive}>
            {renderContent()}
        </StatCardWrapper>
    );
};

const SpotifyContent = ({ logo, stats, tracks, engagement, isVisible }: PlatformCardProps) => {
    const mainStat = stats?.find(s => s.label === "Monthly Listeners");
    const otherStats = stats?.filter(s => s.label !== "Monthly Listeners" && s.label !== "Global Rank" && s.label !== "Popularity") || [];
    const globalRank = stats?.find(s => s.label === "Global Rank");
    const popularity = stats?.find(s => s.label === "Popularity");

    return (
        <div>
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-3xl font-bold text-white" style={{textShadow: '0 0 10px var(--platform-color)'}}>Spotify</h3>
                {logo && <Image src={logo} alt="Spotify Logo" width={100} height={30} className="object-contain" />}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div className='flex flex-col items-center justify-center'>
                    <Users className="w-8 h-8 text-[var(--platform-color)] mb-2" />
                    <p className="text-4xl font-bold text-white">
                        {isVisible && <AnimatedCounter to={Number(mainStat?.value) || 0} format="default" />}
                    </p>
                    <p className="text-sm text-white/60">{mainStat?.label}</p>
                </div>
                <div className="grid grid-cols-2 gap-4 col-span-2">
                    {otherStats.map(stat => (
                        <div key={stat.label} className="bg-white/5 p-3 rounded-lg text-center">
                            {stat.icon && React.createElement(iconMap[stat.icon], { className: "w-5 h-5 text-[var(--platform-color)] mx-auto mb-1" })}
                            <p className="text-xl font-bold text-white">{typeof stat.value === 'number' ? (isVisible && <AnimatedCounter to={stat.value} format="short" />) : stat.value}</p>
                            <p className="text-xs text-white/60">{stat.label}</p>
                        </div>
                    ))}
                </div>
            </div>
             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-2">
                    <h4 className="font-semibold text-white mb-2">Top Tracks</h4>
                    <div className="space-y-1">
                        {tracks?.map((track, i) => (
                            <div key={track.name} className="flex items-center gap-2">
                                <p className="text-sm text-white/70 w-1/3 truncate" title={track.name}>{track.name}</p>
                                <div className="w-2/3 relative">
                                    <Progress value={isVisible ? track.percentage : 0} className="h-5" style={{ '--progress-color': 'var(--platform-color)' } as React.CSSProperties} />
                                    <span className="absolute left-2 top-1/2 -translate-y-1/2 text-xs font-bold text-white z-10">{track.percentage}%</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="flex flex-col items-center justify-around text-center">
                     <div className="relative w-28 h-28">
                        <svg className="w-full h-full" viewBox="0 0 36 36">
                            <path className="text-[var(--platform-color)]/20" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3" />
                            <path className="text-[var(--platform-color)]" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3" strokeDasharray={`${popularity?.value || 0}, 100`} strokeDashoffset="0" strokeLinecap="round" style={{ transition: 'stroke-dasharray 1.5s ease-out' }} />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <p className="text-3xl font-bold text-white">{isVisible && <AnimatedCounter to={Number(popularity?.value) || 0} />}%</p>
                        </div>
                    </div>
                    <p className="text-sm text-white/60 mt-2">{popularity?.label}</p>
                     <div className="text-center mt-4">
                        <p className="text-xs text-white/60">{globalRank?.label}</p>
                        <p className="text-2xl font-bold text-white flex items-center justify-center gap-1">
                            <TrendingUp className="w-5 h-5 text-green-400" />
                            {globalRank?.value}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

const ShazamContent = ({ logo, stats, tracks, isVisible }: PlatformCardProps) => {
    const totalShazams = stats?.[0]?.value || 0;
    const topTrackValue = Math.max(...(tracks || []).map(t => t.value || 0));
    return (
        <div className="relative">
            <div className="absolute inset-0 opacity-10 bg-center bg-repeat" style={{backgroundImage: "url('/fingerprint.svg')"}} />
            <div className="absolute inset-0 z-[-1] sound-wave-bg" />
            <div className="relative z-10">
                <div className="flex justify-between items-start mb-4">
                    <div>
                        <h3 className="text-3xl font-bold text-white" style={{textShadow: '0 0 10px var(--platform-color)'}}>Shazams</h3>
                        <p className="text-5xl font-bold text-white mt-1">
                           {isVisible && <AnimatedCounter to={Number(totalShazams)} format="default" />}
                        </p>
                    </div>
                    {logo && <Image src={logo} alt="Shazam Logo" fill className="object-contain w-12 h-12 absolute top-0 right-0" />}
                </div>

                <h4 className="font-semibold text-white mb-2">Top Tracks</h4>
                <div className="grid grid-cols-3 md:grid-cols-5 gap-x-2 gap-y-4 text-center">
                    {(tracks || []).slice(0, 5).map((track, i) => {
                        const percentage = topTrackValue > 0 ? ((track.value || 0) / topTrackValue) * 100 : 0;
                        return (
                            <div key={track.name} className="flex flex-col-reverse items-center gap-2">
                                <p className="text-xs text-white/60 w-full truncate">{track.name}</p>
                                <div className="w-full h-32 bg-white/10 rounded-full relative flex items-end">
                                    <div className="w-full bg-gradient-to-t from-[var(--platform-color)] to-[#56b5ff] rounded-full" style={{ height: isVisible ? `${percentage}%` : '0%', transition: `height 1.2s cubic-bezier(0.25, 1, 0.5, 1) ${i * 100}ms` }}>
                                        {i === 0 && <Crown className="absolute -top-6 left-1/2 -translate-x-1/2 w-5 h-5 text-yellow-400" />}
                                    </div>
                                    <div className="absolute -bottom-5 text-xs font-bold text-white">{track.value?.toLocaleString()}</div>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>
        </div>
    );
};

const TikTokContent = ({ logo, stats, topVideos, secondaryColor, isVisible }: PlatformCardProps) => {
    return (
        <div className="relative min-h-full">
            <div className="absolute inset-0 z-[-1] overflow-hidden">
                <div className="absolute -top-1/4 -left-1/4 w-1/2 h-1/2 bg-[var(--platform-color)]/50 rounded-full blur-3xl animate-blob"></div>
                <div className="absolute -bottom-1/4 -right-1/4 w-1/2 h-1/2" style={{backgroundColor: secondaryColor, opacity: 0.5, borderRadius: '9999px', filter: 'blur(2rem)'}}/>
            </div>
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-3xl font-bold text-white" style={{textShadow: `0 0 5px var(--platform-color), 0 0 5px ${secondaryColor}`}}>TikTok</h3>
                {logo && <Image src={logo} alt="TikTok Logo" width={96} height={32} className="object-contain" />}
            </div>
            <div className="grid grid-cols-2 gap-4 mb-6">
                {(stats || []).map(stat => (
                    <div key={stat.label} className="bg-white/5 p-3 rounded-lg text-center backdrop-blur-sm">
                        {stat.icon && React.createElement(iconMap[stat.icon], { className: "w-5 h-5 text-white mx-auto mb-1 opacity-70" })}
                        <p className="text-lg font-bold text-white">
                            {typeof stat.value === 'number' ? (isVisible && <AnimatedCounter to={stat.value} />) : stat.value}
                        </p>
                        <p className="text-xs text-white/60">{stat.label}</p>
                    </div>
                ))}
            </div>
            <div>
                <h4 className="font-semibold text-white mb-2">Top Videos</h4>
                <div className="space-y-2">
                    {(topVideos || []).map(video => (
                        <div key={video} className="flex items-center gap-2 bg-white/5 p-2 rounded-md backdrop-blur-sm">
                            <Music className="w-4 h-4 text-white/70" />
                            <p className="text-sm text-white/80 truncate">{video}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

const AppleMusicContent = ({ logo, stats, tracks, isVisible }: PlatformCardProps) => {
    return (
        <div>
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-2xl font-bold text-white">Apple Music</h3>
                {logo && <Image src={logo} alt="Apple Music Logo" width={40} height={40} className="object-contain rounded-lg" />}
            </div>
            <div className="grid grid-cols-2 gap-4 mb-4">
                {(stats || []).map(stat => (
                    <div key={stat.label} className="text-center bg-white/5 p-2 rounded-lg">
                        <p className="text-2xl font-bold text-white">{typeof stat.value === 'number' ? (isVisible && <AnimatedCounter to={stat.value} format="default" />) : stat.value}</p>
                        <p className="text-xs text-white/60">{stat.label}</p>
                    </div>
                ))}
            </div>
            <div>
                <h4 className="font-semibold text-white mb-2">Top Tracks</h4>
                <div className="space-y-2">
                    {(tracks || []).map(track => (
                        <div key={track.name} className="flex items-center justify-between bg-white/5 p-2 rounded-lg">
                            <p className="text-sm text-white/80">{track.name}</p>
                            <Play className="w-5 h-5 text-[var(--platform-color)]" />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

const RadioContent = ({ stats, isVisible }: PlatformCardProps) => {
    return (
        <div className="relative flex flex-col items-center justify-center h-full min-h-[200px] text-center">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <Radio className="w-24 h-24 text-[var(--platform-color)]/20" />
                <div className="absolute inset-0 radio-wave" style={{ borderColor: 'var(--platform-color)' }}></div>
                <div className="absolute inset-0 radio-wave" style={{ borderColor: 'var(--platform-color)', animationDelay: '1s' }}></div>
            </div>
            <div className="relative z-10">
                <h3 className="text-2xl font-bold text-white">Radio Plays</h3>
                <div className="flex gap-4 justify-center mt-4">
                    {(stats || []).map(stat => (
                        <div key={stat.label}>
                            <p className="text-3xl font-bold text-[var(--platform-color)]">{stat.value}</p>
                            <p className="text-xs text-white/60">{stat.label}</p>
                        </div>
                    ))}
                </div>
            </div>
             <style jsx>{`
                @keyframes wave { 0% { transform: scale(0.5); opacity: 1; } 100% { transform: scale(1.5); opacity: 0; } }
                .radio-wave { position: absolute; inset: 0; border: 2px solid; border-radius: 50%; animation: wave 2s infinite; }
            `}</style>
        </div>
    );
};

const SoundCloudContent = ({ logo, stats, engagement, isVisible }: PlatformCardProps) => {
    return (
        <div className="min-h-[200px]">
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-2xl font-bold text-white">SoundCloud</h3>
                {logo && <Image src={logo} alt="SoundCloud Logo" width={48} height={48} />}
            </div>
            <div className="grid grid-cols-2 gap-4 text-center">
                {(stats || []).map(stat => (
                    <div key={stat.label}>
                        {stat.icon && React.createElement(iconMap[stat.icon], { className: "w-6 h-6 text-[var(--platform-color)] mx-auto mb-1" })}
                        <p className="text-xl font-bold text-white">{isVisible && <AnimatedCounter to={Number(stat.value)} format="default" />}</p>
                        <p className="text-xs text-white/60">{stat.label}</p>
                    </div>
                ))}
            </div>
            {engagement && (
                <div className="mt-4 text-center">
                    <p className="text-xl font-bold text-white">{isVisible && <AnimatedCounter to={engagement} format="default" />}%</p>
                    <p className="text-xs text-white/60">Avg Engagement</p>
                </div>
            )}
        </div>
    );
};

const PresentationContent = ({ name, logo, title, subtitle, icon }: { name: string, logo?: string | null, title?: string, subtitle?: string, icon?: React.ReactNode }) => {
    return (
        <div className="flex flex-col justify-center items-center text-center min-h-[200px]">
            {logo && <Image src={logo as string} alt={`${name} Logo`} width={name === 'X' ? 40 : 100} height={name === 'X' ? 40 : 25} className="mb-4" />}
            {title && <h3 className="text-xl font-bold text-white mb-2">{title}</h3>}
            {subtitle && <p className="text-white/70 mt-2 bg-white/10 p-4 rounded-lg border border-white/20">{subtitle}</p>}
            {icon && 
                <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center mt-4">
                    {icon}
                </div>
            }
        </div>
    );
};
