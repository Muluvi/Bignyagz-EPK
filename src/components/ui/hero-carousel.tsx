
'use client';

import Image from 'next/image';
import { ASSETS } from '@/lib/assets';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';
import Autoplay from "embla-carousel-autoplay";
import { cn } from '@/lib/utils';
import { useEffect, useState, useRef } from 'react';
import type { CarouselApi } from '@/components/ui/carousel';

export default function HeroCarousel() {
  const [api, setApi] = useState<CarouselApi>();
  const [activeIndex, setActiveIndex] = useState(0);
  const autoplay = useRef(
    Autoplay({
      delay: 8000,
      stopOnInteraction: false,
      playOnInit: true,
    })
  );

  useEffect(() => {
    if (!api) return;
    
    const onSelect = () => {
      setActiveIndex(api.selectedScrollSnap());
    };
    
    api.on('select', onSelect);
    onSelect(); // Set initial active index

    return () => {
      api.off('select', onSelect);
    };
  }, [api]);

  return (
    <div className="absolute inset-0 w-full h-full animate-blur-in">
      <Carousel
        setApi={setApi}
        className="w-full h-full"
        plugins={[autoplay.current]}
        opts={{
          loop: true,
          duration: 80,
        }}
      >
        <CarouselContent className="h-full">
          {ASSETS.images.hero.map((image, index) => (
            <CarouselItem key={index} className="h-full will-change-transform">
              <div className={cn("relative w-full h-full overflow-hidden")}>
                <Image
                  src={image.url}
                  alt={image.alt}
                  fill
                  priority={index === 0}
                  className={cn(
                    "object-cover",
                    activeIndex === index && "animate-ken-burns"
                  )}
                  style={{ objectPosition: image.position || 'center 30%'}}
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </div>
  );
}
