
'use client';
import { cn } from "@/lib/utils";
import Image from "next/image";
import { Play } from 'lucide-react';
import { StatCard } from "./stat-card";
import { AnimatedCounter } from "../animated-counter";

const stats = [
    { label: "Charts Total", value: 2 },
    { label: "Countries", value: 2 },
    { label: "iTunes Charts", value: 5 },
    { label: "Playlists", value: 2 },
];

const topTracks = [
    { name: "Tough Love – Outro" },
    { name: "Nawe" }
];

export const AppleMusicCard = () => {
    return (
      <StatCard
        platform="apple-music"
        href="https://music.apple.com/gb/artist/big-nyagz/1780787563"
        className="from-[#FA243C]/20 to-[#ff9bA6]/20 border-[#FA243C]/40"
      >
        <div className="flex justify-between items-center mb-4">
            <h3 className="text-2xl font-bold text-white">Apple Music</h3>
            <div className="relative w-10 h-10 glossy-logo">
                <Image src="https://res.cloudinary.com/da5j0zjok/image/upload/v1764345023/Apple_Music_Icon_13_ci6kxs.jpg" alt="Apple Music Logo" fill className="object-contain rounded-lg" />
            </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4">
            {stats.map(stat => (
                <div key={stat.label} className="text-center bg-white/5 p-2 rounded-lg">
                    <p className="text-2xl font-bold text-white"><AnimatedCounter to={stat.value} format="default" /></p>
                    <p className="text-xs text-white/60">{stat.label}</p>
                </div>
            ))}
        </div>

        <div>
            <h4 className="font-semibold text-white mb-2">Top Tracks</h4>
            <div className="space-y-2">
                {topTracks.map(track => (
                    <div key={track.name} className="flex items-center justify-between bg-white/5 p-2 rounded-lg">
                        <p className="text-sm text-white/80">{track.name}</p>
                        <Play className="w-5 h-5 text-[#FA243C]" />
                    </div>
                ))}
            </div>
        </div>

        <style jsx>{`
            .glossy-logo::after {
                content: '';
                position: absolute;
                top: 0;
                left: 0;
                right: 0;
                height: 50%;
                border-radius: 8px 8px 0 0;
                background: linear-gradient(to bottom, rgba(255,255,255,0.3), transparent);
            }
        `}</style>
      </StatCard>
    );
};
