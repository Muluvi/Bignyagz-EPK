
'use client';
import { StatsCard } from './stats-card';
import { AnimatedCounter } from '@/components/ui/animated-counter';
import { Trophy, Globe, Italic } from 'lucide-react';

const StatItem = ({ icon: Icon, value, label }: { icon: React.ElementType, value: number, label: string }) => (
    <div className="text-center bg-black/20 p-4 rounded-lg">
      <Icon className="mx-auto w-6 h-6 text-primary mb-2" />
      <div className="text-2xl font-bold text-white">
        <AnimatedCounter from={0} to={value} />
      </div>
      <p className="text-xs text-muted-foreground">{label}</p>
    </div>
);

export function AppleMusicCard() {
  return (
    <StatsCard 
        iconUrl="https://res.cloudinary.com/da5j0zjok/image/upload/v1764345023/Apple_Music_Icon_13_ci6kxs.jpg" 
        title="Apple Music"
    >
      <div className="grid grid-cols-3 gap-2">
        <StatItem icon={Trophy} value={2} label="Charts" />
        <StatItem icon={Globe} value={2} label="Countries" />
        <StatItem icon={Italic} value={5} label="iTunes Charts" />
      </div>
    </StatsCard>
  );
}
