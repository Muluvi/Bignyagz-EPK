
'use client';
import { Play } from 'lucide-react';
import { StatCard } from "./stat-card";
import Image from "next/image";

export const MixcloudCard = () => {
    return (
      <StatCard
        platform="mixcloud"
        href="https://www.mixcloud.com/Bignyagz/"
        className="from-[#FF6600]/20 to-[#ff8c3b]/20 border-[#FF6600]/40 flex flex-col justify-center items-center text-center min-h-[200px]"
      >
        <Image src="https://res.cloudinary.com/da5j0zjok/image/upload/v1763590483/Mixcloud_id4qW2-I7h_0_qokvrp.png" alt="Mixcloud Logo" width={100} height={25} className="mb-4" />
        <h3 className="text-xl font-bold text-white mb-2">DJ Mixes & Sets</h3>
        <p className="text-white/70 mb-4">Listen to the latest mixes.</p>
        <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center pulse-animation">
            <Play className="w-10 h-10 text-white ml-1" />
        </div>
        <style jsx>{`
            @keyframes pulse {
                0%, 100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(255, 102, 0, 0.4); }
                50% { transform: scale(1.05); box-shadow: 0 0 0 10px rgba(255, 102, 0, 0); }
            }
            .pulse-animation {
                animation: pulse 2s infinite;
            }
        `}</style>
      </StatCard>
    );
};
