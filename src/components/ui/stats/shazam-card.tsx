
'use client';
import { StatsCard } from './stats-card';
import { AnimatedCounter } from '@/components/ui/animated-counter';
import { Music2 } from 'lucide-react';
import { AudienceList } from '../audience-list';

export function ShazamCard() {
  return (
    <StatsCard 
        iconUrl="https://res.cloudinary.com/da5j0zjok/image/upload/v1764356010/shazam-seeklogo_xc7ahw.png" 
        title="Shazam"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        <div className="text-center bg-black/20 p-6 rounded-lg">
          <Music2 className="mx-auto w-8 h-8 text-primary mb-3" />
          <div className="text-4xl font-bold text-white">
            <AnimatedCounter from={0} to={3400} />
          </div>
          <p className="text-sm text-muted-foreground">Total Shazams</p>
        </div>
        <div>
            <h4 className="text-sm font-semibold text-foreground/80 mb-3 text-center md:text-left">Top Countries</h4>
            <AudienceList />
        </div>
      </div>
    </StatsCard>
  );
}
