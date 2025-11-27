import Link from 'next/link';
import { PLAYLISTS } from '@/lib/data';
import { Card } from '@/components/ui/card';
import { SpotifyIcon, AppleMusicIcon } from '@/components/icons';
import { ScrollReveal } from '../scroll-reveal';

const platformIcons: { [key: string]: React.ElementType } = {
  Spotify: SpotifyIcon,
  'Apple Music': AppleMusicIcon,
};

export default function StreamingSection() {
  const stats = [
    { label: 'Monthly Listeners', value: '250K+' },
    { label: 'Total Streams', value: '10M+' },
    { label: 'Playlist Features', value: '50+' },
  ];

  return (
    <section id="streaming" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <h2 className="font-headline text-4xl md:text-5xl uppercase text-center mb-12">Streaming Presence</h2>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-8 mb-16 text-center">
          {stats.map((stat, index) => (
            <ScrollReveal key={stat.label} delay={index * 150}>
              <div className="p-6">
                <p className="font-headline text-5xl md:text-6xl text-primary mb-2">{stat.value}</p>
                <p className="text-muted-foreground uppercase tracking-widest">{stat.label}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={300}>
            <h3 className="text-2xl font-bold text-center mb-8">Featured On</h3>
        </ScrollReveal>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-4xl mx-auto">
          {PLAYLISTS.map((playlist, index) => {
            const Icon = platformIcons[playlist.platform];
            return (
              <ScrollReveal key={playlist.name} delay={400 + index * 100}>
                <Link href={playlist.url} target="_blank" rel="noopener noreferrer">
                  <Card className="group p-4 bg-card/50 flex flex-col items-center justify-center h-32 md:h-40 text-center transition-all duration-300 hover:bg-accent hover:text-accent-foreground hover:-translate-y-2">
                    {Icon && <Icon className="h-8 w-8 mb-2 text-primary group-hover:text-accent-foreground" />}
                    <p className="font-semibold text-sm md:text-base">{playlist.name}</p>
                  </Card>
                </Link>
              </ScrollReveal>
            )
          })}
        </div>
      </div>
    </section>
  );
}
