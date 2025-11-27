import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { AppleMusicIcon, SoundcloudIcon, SpotifyIcon } from '@/components/icons';
import { AnimatedWaveform } from '@/components/ui/animated-waveform';
import { ScrollReveal } from '../scroll-reveal';

export default function TrackSpotlightSection() {
    const trackArt = PlaceHolderImages.find(img => img.id === 'hakuna-kulala-art');

    const streamingPlatforms = [
        { name: 'Spotify', icon: SpotifyIcon, url: '#' },
        { name: 'Apple Music', icon: AppleMusicIcon, url: '#' },
        { name: 'SoundCloud', icon: SoundcloudIcon, url: '#' },
    ]

    return (
        <section id="music" className="py-20 md:py-32 relative overflow-hidden bg-black/50">
            <div className="absolute inset-0 animated-gradient opacity-20" />
            <div className="container mx-auto px-4 relative z-10">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <ScrollReveal>
                        <div className="relative aspect-square max-w-md mx-auto rounded-lg overflow-hidden shadow-2xl shadow-primary/10">
                            {trackArt && (
                                <Image
                                    src={trackArt.imageUrl}
                                    alt="Album art for Hakuna Kulala"
                                    fill
                                    className="object-cover"
                                    data-ai-hint={trackArt.imageHint}
                                />
                            )}
                        </div>
                    </ScrollReveal>
                    
                    <div className="text-center md:text-left">
                        <ScrollReveal delay={200}>
                            <Badge variant="outline" className="mb-4 text-primary border-primary">Featured Track</Badge>
                            <h2 className="font-headline text-4xl md:text-6xl text-white">
                                Hakuna Kulala
                            </h2>
                            <p className="text-xl md:text-2xl text-muted-foreground mt-2">feat. Nes Mburu</p>
                        </ScrollReveal>
                        
                        <ScrollReveal delay={300}>
                            <div className="my-8">
                                <AnimatedWaveform />
                            </div>
                        </ScrollReveal>

                        <ScrollReveal delay={400}>
                            <p className="text-lg mb-6">Listen on your favorite platform:</p>
                            <div className="flex flex-wrap justify-center md:justify-start gap-4">
                                {streamingPlatforms.map(({ name, icon: Icon, url}) => (
                                    <Button key={name} asChild variant="secondary" size="lg">
                                        <a href={url} target="_blank" rel="noopener noreferrer">
                                            <Icon className="mr-2 h-5 w-5" />
                                            {name}
                                        </a>
                                    </Button>
                                ))}
                            </div>
                        </ScrollReveal>
                    </div>
                </div>
            </div>
        </section>
    )
}
