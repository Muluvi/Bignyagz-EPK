import Image from 'next/image';
import { RELEASES } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { ReleaseStatus } from '@/lib/types';
import { ScrollReveal } from '../scroll-reveal';
import { cn } from '@/lib/utils';

const statusColors: Record<ReleaseStatus, string> = {
  Released: 'bg-green-500/20 text-green-400 border-green-500/30',
  Upcoming: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  'In Production': 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
};

const FeaturedRelease = () => {
    const featured = RELEASES.find(r => r.featured);
    if (!featured) return null;

    return (
        <ScrollReveal>
            <Card className="bg-gradient-to-br from-primary/10 via-background to-background border-primary/20 overflow-hidden">
                <div className="grid md:grid-cols-2 items-center">
                    <div className="p-8">
                        <Badge variant="outline" className={cn("mb-4", statusColors[featured.status])}>{featured.status}</Badge>
                        <h3 className="font-headline text-3xl md:text-4xl animated-gradient-text">{featured.title}</h3>
                        <p className="text-lg text-muted-foreground mt-2">{featured.artist}</p>
                        <p className="text-accent font-bold mt-4">{featured.date}</p>
                    </div>
                    {featured.imageUrl && (
                        <div className="relative h-64 md:h-full w-full">
                            <Image
                                src={featured.imageUrl}
                                alt={`Album art for ${featured.title}`}
                                fill
                                className="object-cover"
                                data-ai-hint={featured.imageHint}
                            />
                        </div>
                    )}
                </div>
            </Card>
        </ScrollReveal>
    )
}

const RegularRelease = ({ release }: { release: (typeof RELEASES)[0] }) => {
    return (
        <Card className="bg-card/50">
            <CardHeader>
                <div className="flex justify-between items-start">
                    <div>
                        <CardTitle>{release.title}</CardTitle>
                        <CardDescription>{release.artist}</CardDescription>
                    </div>
                    <Badge variant="outline" className={statusColors[release.status]}>{release.status}</Badge>
                </div>
            </CardHeader>
            <CardContent>
                <p className="text-sm text-muted-foreground">{release.date}</p>
            </CardContent>
        </Card>
    )
}

export default function ReleasesSection() {
  const otherReleases = RELEASES.filter(r => !r.featured);

  return (
    <section id="releases" className="py-20 md:py-32 bg-card/30">
      <div className="container mx-auto px-4">
        <ScrollReveal>
            <h2 className="font-headline text-4xl md:text-5xl uppercase text-center mb-12">Releases Pipeline</h2>
        </ScrollReveal>

        <div className="space-y-8">
            <FeaturedRelease />

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 pt-8">
                {otherReleases.map((release, index) => (
                    <ScrollReveal key={release.title} delay={index * 100}>
                        <RegularRelease release={release} />
                    </ScrollReveal>
                ))}
            </div>
        </div>
      </div>
    </section>
  );
}
