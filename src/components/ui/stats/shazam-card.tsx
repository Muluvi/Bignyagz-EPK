
'use client';
import Image from "next/image";
import { Crown } from "lucide-react";
import { StatCard } from "./stat-card";
import { AnimatedCounter } from "../animated-counter";

const topTracks = [
    { name: "Rejea", value: 2095 },
    { name: "Hakuna Kulala", value: 431 },
    { name: "Running", value: 423 },
    { name: "Likizo", value: 254 },
    { name: "Nawe", value: 112 },
    { name: "Kilengeta", value: 43 },
    { name: "Tucheze", value: 27 },
    { name: "Tough Love – Outro", value: 14 },
    { name: "Rejea – Instrumental", value: 1 },
];

const totalShazams = 3400;
const maxShazams = Math.max(...topTracks.map(t => t.value));

export const ShazamCard = () => {
    return (
      <StatCard
        platform="shazam"
        isInteractive={false}
        className="from-[#0088FF]/15 to-[#56b5ff]/15 border-[#0088FF]/30 relative overflow-hidden"
      >
        <div className="absolute inset-0 opacity-10 bg-center bg-repeat" style={{backgroundImage: "url('/fingerprint.svg')"}} />
         <div className="absolute inset-0 z-[-1] sound-wave-bg" />

        <div className="relative z-10">
            <div className="flex justify-between items-start mb-4">
                <div>
                    <h3 className="text-3xl font-bold text-white" style={{textShadow: '0 0 10px #0088FF'}}>Shazams</h3>
                    <p className="text-5xl font-bold text-white mt-1">
                        <AnimatedCounter to={totalShazams} format="default" />
                    </p>
                </div>
                <div className="relative w-12 h-12 pulse-glow-shazam">
                     <Image src="https://res.cloudinary.com/da5j0zjok/image/upload/v1764356010/shazam-seeklogo_xc7ahw.png" alt="Shazam Logo" fill className="object-contain" />
                </div>
            </div>

            <h4 className="font-semibold text-white mb-2">Top Tracks</h4>
            <div className="grid grid-cols-3 md:grid-cols-5 gap-x-2 gap-y-4 text-center">
                {topTracks.slice(0, 5).map((track, i) => {
                     const percentage = (track.value / maxShazams) * 100;
                     return (
                        <div key={track.name} className="flex flex-col-reverse items-center gap-2">
                            <p className="text-xs text-white/60 w-full truncate">{track.name}</p>
                            <div className="w-full h-32 bg-white/10 rounded-full relative flex items-end">
                                <div className="w-full bg-gradient-to-t from-[#0088FF] to-[#56b5ff] rounded-full animate-fill-vertical" style={{'--fill-height': `${percentage}%`, animationDelay: `${i * 100}ms`} as React.CSSProperties}>
                                    {i === 0 && <Crown className="absolute -top-6 left-1/2 -translate-x-1/2 w-5 h-5 text-yellow-400" />}
                                </div>
                                <div className="absolute -bottom-5 text-xs font-bold text-white">{track.value.toLocaleString()}</div>
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
        <style jsx>{`
            @keyframes pulse-shazam {
                0%, 100% { transform: scale(1); filter: drop-shadow(0 0 5px #0088FF); }
                50% { transform: scale(1.1); filter: drop-shadow(0 0 20px #0088FF); }
            }
            .pulse-glow-shazam {
                animation: pulse-shazam 3s infinite;
                border-radius: 50%;
            }
            @keyframes fill-vertical {
                from { height: 0%; }
                to { height: var(--fill-height, 100%); }
            }
            .animate-fill-vertical {
                animation: fill-vertical 1.2s cubic-bezier(0.25, 1, 0.5, 1) forwards;
                height: 0;
            }

             @keyframes sound-wave {
                0% {
                    transform: scale(0.1);
                    opacity: 0.5;
                }
                100% {
                    transform: scale(1.5);
                    opacity: 0;
                }
            }
            .sound-wave-bg::before, .sound-wave-bg::after {
                content: '';
                position: absolute;
                top: 20%;
                left: 70%;
                width: 200px;
                height: 200px;
                border: 2px solid rgba(0, 136, 255, 0.2);
                border-radius: 50%;
                animation: sound-wave 3s infinite linear;
            }
            .sound-wave-bg::after {
                animation-delay: 1.5s;
            }
        `}</style>
      </StatCard>
    );
};
