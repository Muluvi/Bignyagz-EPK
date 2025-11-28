
'use client';

import { ScrollReveal } from '@/components/ui/scroll-reveal';
import { SOCIAL_MEDIA_LINKS, MUSIC_PLATFORM_LINKS } from '@/lib/data';
import Image from 'next/image';

function SocialMarquee() {
  const marqueeItems = [...SOCIAL_MEDIA_LINKS, ...SOCIAL_MEDIA_LINKS];
  return (
    <div className="relative w-full overflow-hidden mask-image-lr py-4">
      <div className="flex w-max animate-marquee">
        {marqueeItems.map((item, index) => (
          <a
            key={`${item.name}-${index}`}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mx-12 flex-shrink-0 h-20 w-40 flex items-center justify-center group transition-all duration-300"
            aria-label={item.name}
          >
            <Image
                src={item.iconUrl || ''}
                alt={`${item.name} logo`}
                width={120}
                height={50}
                className="object-contain max-h-12 w-auto transition-transform duration-300 group-hover:scale-110"
            />
            <div 
              className="absolute inset-0 rounded-full transition-all duration-300 opacity-0 group-hover:opacity-100"
              style={{
                boxShadow: `0 0 30px 6px ${item.color || 'hsl(var(--primary))'}`
              }} 
            />
          </a>
        ))}
      </div>
    </div>
  );
}

function MusicMarquee() {
    const marqueeItems = [...MUSIC_PLATFORM_LINKS, ...MUSIC_PLATFORM_LINKS];
    return (
      <div className="relative w-full overflow-hidden mask-image-lr py-4">
        <div className="flex w-max animate-marquee-reverse">
          {marqueeItems.map((item, index) => (
            <a
              key={`${item.name}-${index}`}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mx-12 flex-shrink-0 h-20 w-40 flex items-center justify-center group transition-all duration-300"
              aria-label={item.name}
            >
              <Image
                  src={item.iconUrl || ''}
                  alt={`${item.name} logo`}
                  width={140}
                  height={50}
                  className="object-contain max-h-12 w-auto transition-transform duration-300 group-hover:scale-110"
              />
               <div 
                className="absolute inset-0 rounded-full transition-all duration-300 opacity-0 group-hover:opacity-100"
                style={{
                  boxShadow: `0 0 30px 6px ${item.color || 'hsl(var(--primary))'}`
                }} 
              />
            </a>
          ))}
        </div>
      </div>
    );
  }

export default function ConnectSection() {
  return (
    <section id="connect" className="w-full py-16 px-4 space-y-12 bg-background">
      <ScrollReveal className="space-y-4 text-center">
        <h2 className="font-headline text-3xl font-bold text-white">CONNECT WITH BIG NYAGZ</h2>
        <p className="text-base text-foreground/70 leading-relaxed max-w-prose mx-auto">
          Follow the journey and tune into the sound across social media and music platforms.
        </p>
      </ScrollReveal>

      <div className="space-y-8">
        <ScrollReveal>
            <h3 className="text-center font-headline text-xl font-semibold text-white mb-4">SOCIAL MEDIA</h3>
        </ScrollReveal>
        <SocialMarquee />
      </div>

      <div className="space-y-8">
        <ScrollReveal>
            <h3 className="text-center font-headline text-xl font-semibold text-white mb-4">STREAMING PLATFORMS</h3>
        </ScrollReveal>
        <MusicMarquee />
      </div>
    </section>
  );
}
