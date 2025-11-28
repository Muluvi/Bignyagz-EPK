
'use client';
import { Eye, Heart, MessageCircle, Share2, Music } from 'lucide-react';
import Image from 'next/image';
import { StatCard } from "./stat-card";
import { AnimatedCounter } from "../animated-counter";

const stats = [
    { icon: Eye, value: 100000, label: "Views" },
    { icon: Heart, value: 5000, label: "Likes" },
    { icon: MessageCircle, value: 250, label: "Comments", format: 'default' as const },
    { icon: Share2, value: 750, label: "Shares", format: 'default' as const },
];

const topVideos = [
    "Rejea – Instrumental",
    "Hakuna Kulala",
    "Running",
    "Kilengeta",
    "Nawe"
];

export const TiktokCard = () => {
    return (
      <StatCard
        platform="tiktok"
        href="https://www.tiktok.com/@bignyagz"
        className="from-[#FE2C55]/20 to-[#25F4EE]/20 border-[#fff]/20 min-h-full"
      >
        <div className="absolute inset-0 z-[-1] overflow-hidden">
          <div className="absolute -top-1/4 -left-1/4 w-1/2 h-1/2 bg-[#FE2C55]/50 rounded-full blur-3xl animate-blob"></div>
          <div className="absolute -bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-[#25F4EE]/50 rounded-full blur-3xl animate-blob animation-delay-4000"></div>
        </div>
        <div className="flex justify-between items-center mb-4">
            <h3 className="text-3xl font-bold text-white" style={{textShadow: '0 0 5px #FE2C55, 0 0 5px #25F4EE'}}>TikTok</h3>
            <div className="relative w-24 h-8 glitch-wrapper">
                <Image src="https://res.cloudinary.com/da5j0zjok/image/upload/v1763657294/TikTok-logo-CMYK-Tag_ddny1w.png" alt="TikTok Logo" fill className="object-contain glitch-img" data-text="TikTok"/>
                <Image src="https://res.cloudinary.com/da5j0zjok/image/upload/v1763657294/TikTok-logo-CMYK-Tag_ddny1w.png" alt="TikTok Logo" fill className="object-contain glitch-img" data-text="TikTok"/>
                <Image src="https://res.cloudinary.com/da5j0zjok/image/upload/v1763657294/TikTok-logo-CMYK-Tag_ddny1w.png" alt="TikTok Logo" fill className="object-contain glitch-img" data-text="TikTok"/>
            </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
            {stats.map(stat => (
                <div key={stat.label} className="bg-white/5 p-3 rounded-lg text-center backdrop-blur-sm">
                    <stat.icon className="w-5 h-5 text-white mx-auto mb-1 opacity-70" />
                    <p className="text-lg font-bold text-white">
                        <AnimatedCounter to={stat.value} format={stat.format === 'default' ? 'default' : 'short'} />+
                    </p>
                    <p className="text-xs text-white/60">{stat.label}</p>
                </div>
            ))}
        </div>

        <div>
            <h4 className="font-semibold text-white mb-2">Top Videos</h4>
            <div className="space-y-2">
                {topVideos.map(video => (
                    <div key={video} className="flex items-center gap-2 bg-white/5 p-2 rounded-md backdrop-blur-sm">
                        <Music className="w-4 h-4 text-white/70" />
                        <p className="text-sm text-white/80 truncate">{video}</p>
                    </div>
                ))}
            </div>
        </div>

        <style jsx>{`
            .glitch-wrapper {
                position: relative;
            }
            .glitch-img {
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background-size: contain;
                background-repeat: no-repeat;
                background-position: center;
            }
            .glitch-img:nth-child(1) {
                clip-path: inset(0 0 50% 0);
                animation: glitch-1 2s infinite;
                filter: drop-shadow(0 0 1px #FE2C55);
            }
            .glitch-img:nth-child(2) {
                clip-path: inset(50% 0 0 0);
                animation: glitch-2 2s infinite;
                filter: drop-shadow(0 0 1px #25F4EE);
            }
             .glitch-img:nth-child(3) {
                 animation: glitch-3 1.5s infinite;
                 opacity: 0.5;
            }

            @keyframes glitch-1 {
                0%, 100% { transform: translate(0, 0); } 20% { transform: translate(-3px, 3px); } 40% { transform: translate(3px, -3px); } 60% { transform: translate(-3px, 3px); } 80% { transform: translate(3px, -3px); }
            }
            @keyframes glitch-2 {
                0%, 100% { transform: translate(0, 0); } 20% { transform: translate(3px, -3px); } 40% { transform: translate(-3px, 3px); } 60% { transform: translate(3px, -3px); } 80% { transform: translate(-3px, 3px); }
            }
             @keyframes glitch-3 {
                0%, 100% { opacity: 0; } 50% { opacity: 0.3; }
            }

            @keyframes blob {
              0%, 100% { transform: translate(0, 0) scale(1); }
              33% { transform: translate(30px, -50px) scale(1.1); }
              66% { transform: translate(-20px, 20px) scale(0.9); }
            }
            .animate-blob {
              animation: blob 8s infinite ease-in-out;
            }
            .animation-delay-4000 {
              animation-delay: -4s;
            }
        `}</style>
      </StatCard>
    );
};
