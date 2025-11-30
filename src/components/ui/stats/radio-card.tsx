
'use client';
import { StatsCard } from './stats-card';
import { AnimatedCounter } from '@/components/ui/animated-counter';
import { Radio, BarChart3 } from 'lucide-react';

export function RadioCard() {
  return (
    <StatsCard iconUrl="https://res.cloudinary.com/da5j0zjok/image/upload/v1763588378/capital-fm-kenya-seeklogo_sdttin.png" title="Radio Play">
       <div className="grid grid-cols-2 gap-4">
        <div className="text-center bg-black/20 p-4 rounded-lg">
            <Radio className="mx-auto w-6 h-6 text-primary mb-2" />
            <div className="text-2xl font-bold text-white">
                <AnimatedCounter from={0} to={306000} format="short"/>
            </div>
            <p className="text-xs text-muted-foreground">Total Spins</p>
        </div>
        <div className="text-center bg-black/20 p-4 rounded-lg">
            <BarChart3 className="mx-auto w-6 h-6 text-primary mb-2" />
            <div className="text-2xl font-bold text-white">
                <AnimatedCounter from={0} to={10} />+
            </div>
            <p className="text-xs text-muted-foreground">Stations</p>
        </div>
       </div>
    </StatsCard>
  );
}
