
'use client';
import { Radio } from 'lucide-react';
import { StatCard } from "./stat-card";
import { AnimatedCounter } from "../animated-counter";

export const RadioCard = () => {
    return (
      <StatCard
        platform="radio"
        isInteractive={false}
        className="from-[#FFB84D]/20 to-[#ffca7a]/20 border-[#FFB84D]/40 text-center min-h-[200px]"
      >
         <div className="relative flex flex-col items-center justify-center h-full">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <Radio className="w-24 h-24 text-[#FFB84D]/20" />
                <div className="absolute inset-0 radio-wave"></div>
                <div className="absolute inset-0 radio-wave" style={{animationDelay: '1s'}}></div>
            </div>
            <div className="relative z-10">
                <h3 className="text-2xl font-bold text-white">Radio Plays</h3>
                <div className="flex gap-4 justify-center mt-4">
                    <div>
                        <p className="text-3xl font-bold text-[#FFB84D]"><AnimatedCounter to={25} format="default" />+</p>
                        <p className="text-xs text-white/60">Total Plays</p>
                    </div>
                    <div>
                        <p className="text-3xl font-bold text-[#FFB84D]"><AnimatedCounter to={10} format="default" />+</p>
                        <p className="text-xs text-white/60">Stations</p>
                    </div>
                </div>
            </div>
         </div>

        <style jsx>{`
            @keyframes wave {
                0% { transform: scale(0.5); opacity: 1; }
                100% { transform: scale(1.5); opacity: 0; }
            }
            .radio-wave {
                position: absolute;
                inset: 0;
                border: 2px solid hsl(var(--primary) / 0.2);
                border-radius: 50%;
                animation: wave 2s infinite;
            }
        `}</style>
      </StatCard>
    );
};
