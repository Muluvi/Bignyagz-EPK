
'use client';
import React from 'react';
import { ScrollReveal } from '@/components/ui/scroll-reveal';
import { Separator } from '../ui/separator';
import { SpotifyCard } from '../ui/stats/spotify-card';
import { AppleMusicCard } from '../ui/stats/apple-music-card';
import { SoundcloudCard } from '../ui/stats/soundcloud-card';
import { ShazamCard } from '../ui/stats/shazam-card';
import { TiktokCard } from '../ui/stats/tiktok-card';
import { RadioCard } from '../ui/stats/radio-card';
import { TwitterCard } from '../ui/stats/twitter-card';
import { MixcloudCard } from '../ui/stats/mixcloud-card';


export default function ConnectSection() {

  return (
    <section id="connect" className="w-full py-16 px-4 space-y-16 bg-background">
      <div className="space-y-12">
        <ScrollReveal>
            <div className="space-y-4 text-center">
                <h2 className="font-headline text-3xl font-bold text-white">CONNECT WITH BIG NYAGZ</h2>
            </div>
        </ScrollReveal>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <ScrollReveal style={{ animationDelay: '100ms' }}>
                <TiktokCard />
            </ScrollReveal>
            <ScrollReveal style={{ animationDelay: '200ms' }}>
                <RadioCard />
            </ScrollReveal>
            <ScrollReveal style={{ animationDelay: '300ms' }}>
                <TwitterCard />
            </ScrollReveal>
             <ScrollReveal style={{ animationDelay: '400ms' }}>
                <MixcloudCard />
            </ScrollReveal>
        </div>
      </div>
      
      <Separator className="my-16 bg-white/10" />

      <div className="space-y-12">
        <ScrollReveal>
            <div className="space-y-4 text-center">
                <h2 className="font-headline text-3xl font-bold text-white">LISTEN TO BIG NYAGZ</h2>
            </div>
        </ScrollReveal>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            <ScrollReveal style={{ animationDelay: '100ms' }}>
                <SpotifyCard />
            </ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <ScrollReveal style={{ animationDelay: '200ms' }}>
                    <AppleMusicCard />
                </ScrollReveal>
                <ScrollReveal style={{ animationDelay: '300ms' }}>
                    <SoundcloudCard />
                </ScrollReveal>
                <ScrollReveal style={{ animationDelay: '400ms' }} className="lg:col-span-2">
                    <ShazamCard />
                </ScrollReveal>
            </div>
        </div>
      </div>
    </section>
  );
}
