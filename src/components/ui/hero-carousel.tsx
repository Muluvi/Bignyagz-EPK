
'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { ASSETS } from '@/lib/assets';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';
import Autoplay from 'embla-carousel-autoplay';

export default function HeroCarousel() {
  return (
    <div className="absolute inset-0 w-full h-full">
      <Carousel
        className="w-full h-full"
        plugins={[
          Autoplay({
            delay: 5000,
            stopOnInteraction: false,
            stopOnMouseEnter: true,
          }),
        ]}
        opts={{
          loop: true,
        }}
      >
        <CarouselContent>
          {ASSETS.images.hero.map((image, index) => (
            <CarouselItem key={index}>
              <div className="relative w-full h-screen">
                <Image
                  src={image.url}
                  alt={image.alt}
                  fill
                  priority={index === 0}
                  className="object-cover animate-ken-burns"
                  sizes="100vw"
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-60" />
    </div>
  );
}
