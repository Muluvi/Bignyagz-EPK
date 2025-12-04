
import Image from 'next/image';
import type { CuratedEvent } from '@/lib/events';
import { Button } from '@/components/ui/button';
import { ExternalLink } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function EventCard({ event }: { event: CuratedEvent }) {
  return (
    <div className={cn(
        "group relative aspect-[3/4] md:aspect-square w-full overflow-hidden rounded-xl",
        "shadow-lg shadow-black/30 transition-all duration-500",
        "animate-border-glow hover:scale-105"
    )}>
      <Image
        src={event.imageUrl}
        alt={`Image for ${event.name}`}
        fill
        className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
        sizes="(max-width: 768px) 90vw, 45vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent transition-all duration-500 group-hover:from-black/90 group-hover:via-black/60" />
      
      <div className="absolute inset-0 flex flex-col justify-end p-6">
        <h3 className="text-2xl md:text-3xl font-headline font-bold text-white drop-shadow-lg">{event.name}</h3>
        <p className="text-md font-light text-foreground/80 italic mt-1">{event.headliners}</p>
        <p className="text-xs uppercase tracking-widest text-muted-foreground mt-4">{event.dateAndVenue}</p>
      </div>

      <div className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-sm">
        <Button size="lg" variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20">
          View Details
          <ExternalLink className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}

    