
'use client';

import Image from 'next/image';
import type { Release } from '@/lib/releases';
import { MUSIC_PLATFORM_LINKS } from '@/lib/data';
import { Button } from './button';
import { ScrollReveal } from './scroll-reveal';
import { Globe } from 'lucide-react';

export function ReleaseListItem({ release, index }: { release: Release, index: number }) {
  const linksToShow = release.links?.map(link => {
    const platform = MUSIC_PLATFORM_LINKS.find(p => p.name === link.platform);
    return platform ? { ...platform, url: link.url } : null;
  }).filter(Boolean);

  const platforms = linksToShow && linksToShow.length > 0 ? linksToShow : null;

  return (
    <ScrollReveal 
        className="flex items-center gap-4 p-2 rounded-lg transition-colors hover:bg-white/5"
        style={{ animationDelay: `${index * 50}ms` }}
    >
      <div className="flex-shrink-0 w-12 h-12 relative rounded-md overflow-hidden">
        <Image
          src={release.artwork}
          alt={`Artwork for ${release.title}`}
          fill
          className="object-cover"
          sizes="10vw"
        />
      </div>
      <div className="flex-grow">
        <p className="font-semibold text-sm text-foreground">{release.title}</p>
        <p className="text-xs text-muted-foreground">{release.artist || 'Big Nyagz'}</p>
      </div>
      <div className="flex items-center gap-2">
        {platforms ? platforms.map(platform => platform && (
          <Button
            key={platform.name}
            size="icon"
            variant="ghost"
            asChild
            className="w-8 h-8 hover:bg-white/10"
          >
            <a href={platform.url} target="_blank" rel="noopener noreferrer" aria-label={`Listen on ${platform.name}`}>
              <Image src={platform.iconUrl} alt={platform.name} width={16} height={16} className="object-contain" />
            </a>
          </Button>
        )) : (
            <Button size="icon" variant="ghost" disabled className="w-8 h-8">
                <Globe className="w-4 h-4 text-muted-foreground" />
            </Button>
        )}
      </div>
    </ScrollReveal>
  );
}
