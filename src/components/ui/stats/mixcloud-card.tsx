
'use client';
import { StatsCard } from './stats-card';
import { DiscAlbum } from 'lucide-react';
import { Button } from '../button';

export function MixcloudCard() {
  return (
    <StatsCard 
        iconUrl="https://res.cloudinary.com/da5j0zjok/image/upload/v1763590483/Mixcloud_id4qW2-I7h_0_qokvrp.png" 
        title="Mixcloud"
    >
      <div className="flex flex-col items-center justify-center text-center h-full">
        <DiscAlbum className="w-10 h-10 text-primary mb-3" />
        <p className="text-sm text-muted-foreground mb-4">DJ Mixes & Sets</p>
        <Button size="sm" asChild>
            <a href="https://www.mixcloud.com/Bignyagz/" target='_blank' rel="noopener noreferrer">
                Listen Now
            </a>
        </Button>
      </div>
    </StatsCard>
  );
}
