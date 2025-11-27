
'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { ASSETS } from '@/lib/assets';

export default function HeroCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const images = ASSETS.images.hero;

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="absolute inset-0 w-full h-full">
      {images.map((image, index) => (
        <div
          key={index}
          className={cn(
            'absolute inset-0 w-full h-full transition-opacity duration-2000',
            index === currentIndex ? 'opacity-60' : 'opacity-0'
          )}
        >
          <Image
            src={image.url}
            alt={image.alt}
            layout="fill"
            objectFit="cover"
            className="animate-ken-burns"
          />
        </div>
      ))}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
    </div>
  );
}
