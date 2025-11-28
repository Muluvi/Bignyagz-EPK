
'use client';
import { StatCard } from "./stat-card";
import Image from "next/image";

export const TwitterCard = () => {
    return (
      <StatCard
        platform="x"
        href="https://x.com/bignyagz"
        className="from-white/10 to-white/5 border-white/30 flex flex-col justify-center items-center text-center min-h-[200px]"
      >
        <Image src="https://res.cloudinary.com/da5j0zjok/image/upload/v1763590344/X_idVRwaKp9b_4_vpw8j2.png" alt="X Logo" width={40} height={40} className="mb-4" />
        <h3 className="text-xl font-bold text-white">Follow for Updates</h3>
        <p className="text-white/70 mt-2 bg-white/10 p-4 rounded-lg border border-white/20">
            Stay connected with the latest news, show announcements, and behind-the-scenes content.
        </p>
      </StatCard>
    );
};
