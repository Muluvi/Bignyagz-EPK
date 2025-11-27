'use client';

import { useState } from 'react';
import Image from 'next/image';
import { placeholderImages } from '@/lib/placeholder-images';
import { Lightbox } from '@/components/ui/lightbox';
import { cn } from '@/lib/utils';
import { ScrollReveal } from '@/components/scroll-reveal';
import { SearchIcon } from 'lucide-react';

const liveImages = placeholderImages.filter(img => img.id.startsWith('live-'));

export default function LiveMomentsSection() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const openLightbox = (index: number) => {
    setCurrentImageIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
  };

  return (
    <section id="live-moments" className="py-24 sm:py-32 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-headline text-center font-bold text-white mb-20 section-header-underline">
          Live Moments
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
          {liveImages.map((image, index) => (
            <ScrollReveal
              key={image.id}
              className={cn(
                "group relative w-full overflow-hidden rounded-lg shadow-lg aspect-[3/4]",
                index === 1 || index === 7 ? 'md:col-span-1 md:row-span-2 aspect-[3/4]' : '',
                index === 4 ? 'sm:col-span-2 sm:row-span-1 aspect-[4/3] sm:aspect-[2/1]' : ''
              )}
              delay={index * 100}
            >
              <Image
                src={image.imageUrl}
                alt={image.description}
                fill
                className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
                onClick={() => openLightbox(index)}
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                onClick={() => openLightbox(index)}
              />
              <div
                className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
              >
                <SearchIcon className="h-12 w-12 text-white/80" />
              </div>
              <div
                className="absolute bottom-0 left-0 w-full p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out"
              >
                <p className="text-white text-sm font-medium drop-shadow-md">{image.description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {lightboxOpen && (
        <Lightbox
          images={liveImages}
          startIndex={currentImageIndex}
          onClose={closeLightbox}
        />
      )}
    </section>
  );
}
