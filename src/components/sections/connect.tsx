
'use client';

import { SOCIAL_MEDIA_LINKS, MUSIC_PLATFORM_LINKS } from '@/lib/data';
import type { SocialLink } from '@/lib/types';
import { ScrollReveal } from '../ui/scroll-reveal';
import { cn } from '@/lib/utils';
import Image from 'next/image';

const LogoCarousel = ({ links, title, reverse = false }: { links: SocialLink[], title: string, reverse?: boolean }) => {
  const extendedLinks = [...links, ...links, ...links]; // Duplicate for seamless looping

  return (
    <div className="w-full">
        <h3 className="text-2xl md:text-3xl font-headline font-semibold text-white mb-6 text-center">{title}</h3>
        <div className="group relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_10%,white_90%,transparent)]">
            <div className={cn(
                "flex animate-marquee group-hover:[animation-play-state:paused]",
                reverse && "animate-marquee-reverse"
            )}>
                {extendedLinks.map((link, index) => (
                    <a
                        key={`${link.name}-${index}`}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={link.name}
                        className="flex-shrink-0 mx-4"
                    >
                        <div className="group/item relative flex h-24 w-24 md:h-32 md:w-32 items-center justify-center rounded-lg glass-card p-4 transition-all duration-300 ease-in-out hover:scale-110 hover:border-primary/50 border border-transparent">
                            <Image src={link.iconUrl} alt={`${link.name} logo`} width={80} height={80} className="h-12 w-12 md:h-16 md:w-16 object-contain text-white/80 transition-colors duration-300 group-hover/item:text-white" />
                            <div className="absolute inset-0 rounded-lg opacity-0 transition-opacity duration-300 group-hover/item:opacity-100"
                                style={{
                                    backgroundImage: 'radial-gradient(circle at center, hsl(var(--primary) / 0.15), transparent 70%)',
                                    boxShadow: '0 0 20px 5px hsl(var(--primary) / 0.05)',
                                }}
                            />
                        </div>
                    </a>
                ))}
            </div>
        </div>
    </div>
  );
};

export default function ConnectSection() {
  return (
    <section id="connect" className="py-24 sm:py-32 bg-background/95">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <h2 className="section-header-underline mb-12 md:mb-20 text-center text-4xl font-bold text-white md:text-5xl">
            Connect with Big Nyagz
          </h2>
        </ScrollReveal>

        <div className="space-y-16">
            <ScrollReveal style={{ animationDelay: '200ms' }}>
              <LogoCarousel links={SOCIAL_MEDIA_LINKS} title="Follow on Social Media" />
            </ScrollReveal>

            <ScrollReveal style={{ animationDelay: '400ms' }}>
              <LogoCarousel links={MUSIC_PLATFORM_LINKS} title="Listen on Streaming Platforms" reverse={true} />
            </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
