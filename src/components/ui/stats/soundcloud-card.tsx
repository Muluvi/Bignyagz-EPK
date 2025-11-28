
'use client';
import { Heart, RefreshCw, Radio, UserPlus } from 'lucide-react';
import Image from 'next/image';
import { StatCard } from "./stat-card";
import { AnimatedCounter } from "../animated-counter";

const stats = [
    { icon: Radio, value: 104, label: "Streams" },
    { icon: Heart, value: 12, label: "Favorites" },
    { icon: RefreshCw, value: 1, label: "Reposts" },
    { icon: UserPlus, value: 3, label: "Followers" },
];

export const SoundcloudCard = () => {
    return (
      <StatCard
        platform="soundcloud"
        href="https://soundcloud.com/nick-wandere"
        className="from-[#FF5500]/20 to-[#ff884d]/20 border-[#FF5500]/40 min-h-[200px]"
      >
        <div className="flex justify-between items-center mb-4">
            <h3 className="text-2xl font-bold text-white">SoundCloud</h3>
            <Image src="https://res.cloudinary.com/da5j0zjok/image/upload/v1763657618/6862469207e5d6b29127bc31_791ac3ab0dddebdbe93c67a87e9cdd28_cloudmark-white-transparent_fs4zcw.png" alt="SoundCloud Logo" width={48} height={48} />
        </div>
        <div className="grid grid-cols-2 gap-4 text-center">
            {stats.map(stat => (
                <div key={stat.label}>
                    <stat.icon className="w-6 h-6 text-[#FF5500] mx-auto mb-1" />
                    <p className="text-xl font-bold text-white"><AnimatedCounter to={stat.value} format="default" /></p>
                    <p className="text-xs text-white/60">{stat.label}</p>
                </div>
            ))}
        </div>
        <div className="mt-4 text-center">
             <p className="text-xl font-bold text-white"><AnimatedCounter to={12.5} format="default" />%</p>
             <p className="text-xs text-white/60">Avg Engagement</p>
        </div>
      </StatCard>
    );
};
