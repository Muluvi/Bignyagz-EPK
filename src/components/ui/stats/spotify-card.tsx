
'use client';
import { Users, ListMusic, Heart, BarChart, TrendingUp } from 'lucide-react';
import Image from 'next/image';
import { StatCard } from "./stat-card";
import { AnimatedCounter } from "../animated-counter";
import { Progress } from "../progress";
import { useEffect, useState } from 'react';

const stats = [
    { icon: Users, value: 3573, label: "Monthly Listeners", format: "default" as const },
    { icon: Heart, value: 333, label: "Followers", format: "default" as const },
    { icon: ListMusic, value: 29, label: "Total Playlists", format: "default" as const },
    { icon: Users, value: 306000, label: "Playlist Reach", format: "short" as const },
];

const topTracks = [
    { name: "Rejea", popularity: 21 },
    { name: "Likizo", popularity: 16 },
    { name: "Nawe", popularity: 13 },
    { name: "Running", popularity: 12 },
    { name: "Hakuna Kulala", popularity: 7 },
    { name: "Kilengeta", popularity: 7 },
    { name: "Tough Love – Outro", popularity: 4 },
    { name: "Rejea – Instrumental", popularity: 3 },
    { name: "Kilengeta (Instrumental Mix)", popularity: 2 },
    { name: "Tucheze", popularity: 1 },
];


function Waveform() {
    const [barStyles, setBarStyles] = useState<React.CSSProperties[]>([]);
  
    useEffect(() => {
      const styles = Array.from({ length: 50 }).map(() => ({
        animationDelay: `${Math.random() * 2}s`,
        animationDuration: `${1 + Math.random() * 1.5}s`,
      }));
      setBarStyles(styles);
    }, []);
  
    if (barStyles.length === 0) return null;
  
    return (
      <div className="absolute bottom-0 left-0 w-full h-[60px] pointer-events-none opacity-5 overflow-hidden mask-image-lr blur-[1px]">
        {barStyles.map((style, i) => (
          <div
            key={i}
            className="waveform-bar"
            style={{
              left: `${i * 2}%`,
              ...style,
            }}
          />
        ))}
      </div>
    );
  }

export const SpotifyCard = () => {
    return (
      <StatCard
        platform="spotify"
        href="https://open.spotify.com/artist/4xukSlub7BM65K97FD4EAF"
        className="from-[#1DB954]/20 to-[#1ed760]/20 border-[#1DB954]/40"
      >
        <div className="flex justify-between items-center mb-4">
            <h3 className="text-3xl font-bold text-white" style={{textShadow: '0 0 10px #1DB954'}}>Spotify</h3>
            <div className="pulse-glow-spotify rounded-full">
                <Image src="https://res.cloudinary.com/da5j0zjok/image/upload/v1764344747/Spotify_Full_Logo_RGB_White_nsm8yk.png" alt="Spotify Logo" width={100} height={30} className="object-contain" />
            </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-6 text-center">
            <div className='flex flex-col items-center justify-center'>
                <Users className="w-8 h-8 text-[#1DB954] mb-2" />
                <p className="text-4xl font-bold text-white" style={{textShadow: '0 0 5px #1DB95480'}}>
                    <AnimatedCounter to={3573} format="default" />
                </p>
                <p className="text-sm text-white/60">Monthly Listeners</p>
            </div>
             <div className="grid grid-cols-2 gap-4 col-span-2">
                <div className="bg-white/5 p-3 rounded-lg">
                    <Heart className="w-5 h-5 text-[#1DB954] mx-auto mb-1" />
                    <p className="text-xl font-bold text-white"><AnimatedCounter to={333} format="default" /></p>
                    <p className="text-xs text-white/60">Followers</p>
                </div>
                 <div className="bg-white/5 p-3 rounded-lg">
                    <ListMusic className="w-5 h-5 text-[#1DB954] mx-auto mb-1" />
                    <p className="text-xl font-bold text-white"><AnimatedCounter to={29} format="default" /></p>
                    <p className="text-xs text-white/60">Total Playlists</p>
                </div>
                <div className="bg-white/5 p-3 rounded-lg col-span-2">
                    <Users className="w-5 h-5 text-[#1DB954] mx-auto mb-1" />
                    <p className="text-xl font-bold text-white"><AnimatedCounter to={306000} format="short" /></p>
                    <p className="text-xs text-white/60">Playlist Reach</p>
                </div>
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2">
                <h4 className="font-semibold text-white mb-2">Top Tracks</h4>
                <div className="space-y-1">
                    {topTracks.map((track, i) => (
                        <div key={track.name} className="flex items-center gap-2 group/track">
                            <p className="text-sm text-white/70 w-1/3 truncate" title={track.name}>{track.name}</p>
                            <div className="w-2/3 relative">
                                <Progress value={track.popularity} className="h-5 racing-bar" style={{animationDelay: `${i * 100}ms`}} />
                                <span className="absolute left-2 top-1/2 -translate-y-1/2 text-xs font-bold text-white z-10">{track.popularity}%</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <div className="flex flex-col items-center justify-around text-center">
                 <div className="relative w-28 h-28">
                    <svg className="w-full h-full" viewBox="0 0 36 36">
                        <path
                            className="text-[#1DB954]/20"
                            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="3"
                        />
                        <path
                            className="text-[#1DB954] popularity-circle"
                            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="3"
                            strokeDasharray="12, 100"
                            strokeDashoffset="0"
                            strokeLinecap="round"
                        />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                         <p className="text-3xl font-bold text-white"><AnimatedCounter to={12} />%</p>
                    </div>
                </div>
                <p className="text-sm text-white/60 mt-2">Popularity</p>
                 <div className="text-center mt-4">
                    <p className="text-xs text-white/60">Global Rank</p>
                    <p className="text-2xl font-bold text-white flex items-center justify-center gap-1">
                        <TrendingUp className="w-5 h-5 text-green-400" />
                        <AnimatedCounter to={506000} format="short" />
                        +
                    </p>
                </div>
            </div>
        </div>

        <Waveform />
        <style jsx>{`
            @keyframes pulse-spotify {
                0% { filter: drop-shadow(0 0 2px #1DB954); }
                50% { filter: drop-shadow(0 0 10px #1DB954); }
                100% { filter: drop-shadow(0 0 2px #1DB954); }
            }
            .pulse-glow-spotify {
                animation: pulse-spotify 3s infinite;
            }
            @keyframes fill-width {
                from { transform: scaleX(0); }
                to { transform: scaleX(1); }
            }
            .racing-bar > div {
                transform-origin: left;
                animation: fill-width 1.2s cubic-bezier(0.25, 1, 0.5, 1) forwards;
                background-image: linear-gradient(to right, #1DB954, #1ed760);
                box-shadow: 0 2px 8px rgba(29, 185, 84, 0.4);
                position: relative;
                overflow: hidden;
            }
            .racing-bar > div::after {
                content: '';
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: linear-gradient(to right, transparent, rgba(255,255,255,0.3), transparent);
                transform: translateX(-100%);
                animation: shimmer 2s infinite;
            }
            @keyframes shimmer {
                100% {
                    transform: translateX(100%);
                }
            }
            @keyframes draw-circle {
                to { stroke-dasharray: 12, 100; }
            }
            .popularity-circle {
                stroke-dasharray: 0, 100;
                animation: draw-circle 1.5s ease-out forwards 0.5s;
                filter: drop-shadow(0 0 5px #1DB954);
            }
             .waveform-bar {
                background: #1DB954;
                animation: waveform-anim 1.5s infinite ease-in-out alternate;
            }
            @keyframes waveform-anim {
                from { height: 5%; opacity: 0.5; }
                to { height: 100%; opacity: 1; }
            }
        `}</style>
      </StatCard>
    );
};
