'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import type { ImagePlaceholder } from '@/lib/placeholder-images';

interface LightboxProps {
  images: ImagePlaceholder[];
  startIndex: number;
  onClose: () => void;
}

export function Lightbox({ images, startIndex, onClose }: LightboxProps) {
  const [currentIndex, setCurrentIndex] = useState(startIndex);

  const goToPrevious = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? images.length - 1 : prevIndex - 1));
  }, [images.length]);

  const goToNext = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex === images.length - 1 ? 0 : prevIndex + 1));
  }, [images.length]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') goToPrevious();
      if (e.key === 'ArrowRight') goToNext();
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose, goToPrevious, goToNext]);

  const currentImage = images[currentIndex];

  return (
    <div className="lightbox-overlay" onClick={onClose}>
      <div className="lightbox-content relative w-[90vw] h-[90vh] max-w-7xl" onClick={(e) => e.stopPropagation()}>
        <button
          onClick={onClose}
          className="absolute -top-10 right-0 md:-right-12 text-white/70 hover:text-white transition-colors z-10"
          aria-label="Close lightbox"
        >
          <X className="h-8 w-8" />
        </button>

        <div className="relative w-full h-full flex items-center justify-center">
            {/* Main Image */}
            <div className="relative w-full h-full">
                 <Image
                    key={currentImage.id}
                    src={currentImage.imageUrl}
                    alt={currentImage.description}
                    fill
                    className="object-contain animate-fade-in"
                    sizes="90vw"
                    priority
                />
            </div>
           

            {/* Navigation */}
            <button
                onClick={goToPrevious}
                className="absolute left-0 md:-left-16 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-2 text-white/70 hover:bg-white/20 hover:text-white transition-all"
                aria-label="Previous image"
            >
                <ChevronLeft className="h-8 w-8" />
            </button>
            <button
                onClick={goToNext}
                className="absolute right-0 md:-right-16 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-2 text-white/70 hover:bg-white/20 hover:text-white transition-all"
                aria-label="Next image"
            >
                <ChevronRight className="h-8 w-8" />
            </button>

            {/* Caption and Counter */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-center text-white/90 bg-black/50 px-4 py-2 rounded-lg">
                <p className="text-sm">{currentImage.description}</p>
                <p className="text-xs mt-1 opacity-70">{currentIndex + 1} / {images.length}</p>
            </div>
        </div>
      </div>
    </div>
  );
}
