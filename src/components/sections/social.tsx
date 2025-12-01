
'use client';

import { PLATFORMS } from '@/lib/platforms';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import { ScrollReveal } from '../ui/scroll-reveal';

export default function SocialSection() {
    const socialPlatforms = PLATFORMS.filter(p => p.type === 'social');
    
  return (
    <section id="connect" className="w-full py-12 space-y-12 overflow-hidden">
      <ScrollReveal className="space-y-4 text-center px-4">
        <h2 className="font-headline text-3xl font-bold text-gradient">Connect with Big Nyagz</h2>
        <p className="text-base text-foreground/60 leading-relaxed max-w-prose mx-auto">
          Join the Community
        </p>
      </ScrollReveal>

      <div className="relative w-full">
        <div className="flex gap-8 px-4 snap-x snap-mandatory overflow-x-auto pb-8 mask-image-lr">
          {socialPlatforms.map((platform, index) => (
            <ScrollReveal
              key={platform.name}
              className="snap-center flex-shrink-0"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <a href={platform.link} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-3 group">
                <div 
                    className="relative w-24 h-24 rounded-full flex items-center justify-center transition-all duration-300 transform group-hover:scale-110"
                >
                    <div 
                        className="absolute inset-0 rounded-full opacity-30 animate-icon-float" 
                        style={{ backgroundColor: platform.color, filter: `blur(12px)`}}
                    />
                    <div 
                        className="absolute inset-0 rounded-full" 
                        style={{ background: `radial-gradient(circle, ${platform.color}66, transparent 70%)` }}
                    />
                    <Image src={platform.logoUrl} alt={`${platform.name} logo`} width={48} height={48} className="object-contain relative z-10"/>
                </div>
                <span className="text-sm font-semibold text-foreground/80">{platform.handle}</span>
              </a>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
