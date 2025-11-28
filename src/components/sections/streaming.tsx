'use client';

import Image from 'next/image';
import { STREAMING_STATS } from '@/lib/streaming';
import { SOCIAL_LINKS } from '@/lib/data';
import { ScrollReveal } from '../ui/scroll-reveal';
import { AnimatedCounter } from '../ui/animated-counter';
import { AudienceChart } from '../ui/audience-chart';
import { SpotifyIcon, AppleMusicIcon, SoundcloudIcon } from '@/components/icons';
import { Youtube } from 'lucide-react';

function StatCard({
  stat,
}: {
  stat: (typeof STREAMING_STATS)[0];
}) {
  const { Icon, value, label } = stat;
  const numericValue = parseFloat(value.replace('K', 'e3').replace('M', 'e6'));

  return (
    <div
      className="relative w-full overflow-hidden rounded-lg p-4 md:p-6 glass-card"
    >
      <Icon
        className="absolute -top-2 -left-2 h-20 w-20 text-primary/10"
      />
      <div className="relative z-10 flex h-full flex-col justify-end">
        <span
          className="text-4xl md:text-5xl font-bold text-primary"
        >
          <AnimatedCounter from={0} to={numericValue} />
        </span>
        <p className="mt-1 text-xs md:text-sm font-medium text-foreground/70">{label}</p>
      </div>
    </div>
  );
}

function SocialIcon({ link }: { link: (typeof SOCIAL_LINKS)[0] }) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative"
    >
      <div
        className="absolute -inset-2 rounded-full bg-primary opacity-0 blur-xl transition-opacity duration-300 group-hover:opacity-50"
        aria-hidden="true"
      />
      <div className="relative transform rounded-full bg-secondary/80 p-4 md:p-5 text-foreground backdrop-blur-sm transition-transform duration-300 group-hover:-translate-y-2 group-hover:scale-110">
        <link.Icon className="h-6 w-6 md:h-8 md:w-8" />
      </div>
    </a>
  );
}


export default function StreamingSection() {
  return (
    <section 
      id="figures" 
      className="py-24 sm:py-32 bg-background/90"
    >
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <h2 className="section-header-underline text-4xl md:text-5xl font-headline text-center font-bold text-white mb-12 md:mb-20">
            Digital Footprint
          </h2>
        </ScrollReveal>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className='lg:col-span-2'>
                <ScrollReveal>
                    <h3 className="text-2xl md:text-3xl font-headline font-semibold text-white mb-2">Key Metrics</h3>
                    <div className="text-muted-foreground mb-6 text-sm flex items-center gap-2 flex-wrap">
                      <span>A snapshot of Big Nyagz's reach across platforms like</span>
                      <div className="flex items-center gap-2">
                        <SpotifyIcon className="h-5 w-5 text-green-500" />
                        <AppleMusicIcon className="h-5 w-5 text-red-500" />
                        <SoundcloudIcon className="h-5 w-5 text-orange-500" />
                        <Youtube className="h-5 w-5 text-red-600" />
                      </div>
                    </div>
                </ScrollReveal>
                <div className="grid grid-cols-1 gap-4 md:gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {STREAMING_STATS.map((stat, index) => (
                        <ScrollReveal 
                        key={stat.label}
                        style={{ animationDelay: `${index * 150}ms` }}
                        >
                        <StatCard stat={stat} />
                        </ScrollReveal>
                    ))}
                </div>
                 <ScrollReveal className="mt-12" style={{ animationDelay: '200ms' }}>
                    <h3 className="text-2xl md:text-3xl font-headline font-semibold text-white mb-6">Socials</h3>
                    <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-8 md:gap-x-10 glass-card p-8 rounded-lg">
                        {SOCIAL_LINKS.map((link) => (
                          <SocialIcon key={link.name} link={link} />
                        ))}
                    </div>
                </ScrollReveal>
            </div>
            <div className="lg:col-span-1">
                 <ScrollReveal style={{ animationDelay: '300ms' }}>
                    <h3 className="text-2xl md:text-3xl font-headline font-semibold text-white mb-6">Global Audience</h3>
                    <div className="glass-card p-2 md:p-4 rounded-lg">
                        <p className="text-center text-muted-foreground mb-4 text-xs md:text-sm px-4">
                            Audience concentration by country, based on streaming and social media data.
                        </p>
                        <div className="h-[300px] md:h-[350px]">
                            <AudienceChart />
                        </div>
                    </div>
                </ScrollReveal>
            </div>
        </div>
      </div>
    </section>
  );
}
