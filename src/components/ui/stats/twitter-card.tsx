
'use client';
import { StatsCard } from './stats-card';
import { AtSign } from 'lucide-react';
import { Button } from '../button';

export function TwitterCard() {
  return (
    <StatsCard 
        iconUrl="https://res.cloudinary.com/da5j0zjok/image/upload/v1763590344/X_idVRwaKp9b_4_vpw8j2.png"
        title="Stay Connected"
    >
      <div className="flex flex-col items-center justify-center text-center h-full">
        <AtSign className="w-10 h-10 text-primary mb-3" />
        <p className="text-sm text-muted-foreground mb-4">Follow for updates</p>
        <Button size="sm" asChild>
             <a href="https://x.com/bignyagz" target='_blank' rel="noopener noreferrer">
                @bignyagz
            </a>
        </Button>
      </div>
    </StatsCard>
  );
}
