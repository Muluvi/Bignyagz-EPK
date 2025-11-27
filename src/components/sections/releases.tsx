
'use client';
import Image from 'next/image';
import { RELEASES } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Release, ReleaseStatus } from '@/lib/types';
import { ScrollReveal } from '../scroll-reveal';
import { cn } from '@/lib/utils';
import { Button } from '../ui/button';
import { SpotifyIcon, AppleMusicIcon, SoundcloudIcon } from '../icons';

const statusStyles: Record<ReleaseStatus, string> = {
  Released: 'border-green-500/50 bg-green-500/10 text-green-400 glow-green',
  Upcoming: 'border-orange-500/50 bg-orange-500/10 text-orange-400 glow-orange',
  'In Production': 'border-blue-500/50 bg-blue-500/10 text-blue-400 glow-blue',
};

const FeaturedReleaseCard = ({ release }: { release: Release }) => {
  return (
    <div className="group/featured perspective-1000">
      <div className="relative transition-transform duration-700 transform-style-3d group-hover/featured:rotate-y-180 w-full">
        {/* Front of the card */}
        <Card className="w-full backface-hidden bg-card/50 backdrop-blur-xl animated-gradient-border-pulse">
            <div className="grid md:grid-cols-2 items-center">
                <div className="p-8">
                    <Badge variant="outline" className={cn(statusStyles[release.status])}>
                        {release.status}
                    </Badge>
                    <h3 className="font-headline text-4xl md:text-5xl animated-gradient-text mt-4">{release.title}</h3>
                    <p className="text-xl text-muted-foreground mt-2">{release.artist}</p>
                    <p className="text-accent font-bold mt-4">{release.date}</p>
                    <p className="text-muted-foreground mt-4 text-sm">Hover to reveal more</p>
                </div>
                {release.imageUrl && (
                    <div className="relative h-64 md:h-full w-full aspect-square">
                        <Image
                            src={release.imageUrl}
                            alt={`Album art for ${release.title}`}
                            fill
                            className="object-cover"
                            data-ai-hint={release.imageHint}
                        />
                    </div>
                )}
            </div>
        </Card>

        {/* Back of the card */}
        <Card className="absolute inset-0 w-full h-full backface-hidden rotate-y-180 bg-card/80 backdrop-blur-xl border-accent/50 flex flex-col items-center justify-center p-8 text-center">
             <h4 className="font-headline text-3xl animated-gradient-text">{release.title}</h4>
            <p className="text-lg text-muted-foreground mt-2">{release.artist}</p>
            <div className="my-6">
                <p className="text-muted-foreground">Release Date</p>
                <p className="text-xl font-bold text-foreground">{release.date}</p>
            </div>
            <div className="flex gap-4">
                 <Button variant="secondary"><SpotifyIcon className="mr-2"/> Spotify</Button>
                 <Button variant="secondary"><AppleMusicIcon className="mr-2"/> Apple Music</Button>
                 <Button variant="secondary"><SoundcloudIcon className="mr-2"/> SoundCloud</Button>
            </div>
        </Card>
      </div>
    </div>
  );
};


const RegularReleaseCard = ({ release }: { release: Release }) => {
    return (
        <Card className="w-full bg-card/50 backdrop-blur-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-lg hover:shadow-primary/20 hover:bg-card/70">
            <CardHeader>
                <div className="flex justify-between items-start">
                    <div>
                        <CardTitle>{release.title}</CardTitle>
                        <CardDescription>{release.artist}</CardDescription>
                    </div>
                    <Badge variant="outline" className={cn(statusStyles[release.status])}>{release.status}</Badge>
                </div>
            </CardHeader>
            <CardContent>
                <p className="text-sm text-muted-foreground">{release.date}</p>
            </CardContent>
        </Card>
    );
};

export default function ReleasesSection() {
  const featuredRelease = RELEASES.find(r => r.featured);
  const otherReleases = RELEASES.filter(r => !r.featured);

  return (
    <section id="releases" className="py-20 md:py-32 bg-card/30">
      <div className="container mx-auto px-4">
        <ScrollReveal>
            <h2 className="font-headline text-4xl md:text-5xl uppercase text-center mb-16">Releases Pipeline</h2>
        </ScrollReveal>

        {featuredRelease && (
             <ScrollReveal className="max-w-4xl mx-auto mb-24">
                <FeaturedReleaseCard release={featuredRelease} />
            </ScrollReveal>
        )}
       
        <div className="relative">
             {/* Timeline */}
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 animated-gradient-vertical-timeline -translate-x-1/2" />

            <div className="space-y-12">
                {otherReleases.map((release, index) => (
                    <div
                        key={release.title}
                        className={cn(
                            "relative flex items-center",
                            index % 2 === 0 ? "justify-start" : "justify-end"
                        )}
                    >
                        <div className={cn(
                            "w-full md:w-5/12",
                             index % 2 === 0 ? "md:pr-8" : "md:pl-8"
                        )}>
                            <ScrollReveal
                                className={cn(
                                    "transition-all duration-700 ease-out",
                                    index % 2 === 0 
                                        ? 'origin-left' 
                                        : 'origin-right'
                                )}
                            >
                                <RegularReleaseCard release={release} />
                            </ScrollReveal>
                        </div>
                        <div className="absolute left-1/2 top-1/2 h-4 w-4 rounded-full bg-primary -translate-x-1/2 -translate-y-1/2 border-4 border-background" />
                    </div>
                ))}
            </div>
        </div>

      </div>
    </section>
  );
}
