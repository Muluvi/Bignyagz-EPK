
'use client';

import React from 'react';
import { ALL_PLATFORM_LINKS } from '@/lib/data';
import { PlatformCard } from '../ui/stats/platform-card';

const spotifyLogo = ALL_PLATFORM_LINKS.find(p => p.name === 'Spotify')?.iconUrl;
const tiktokLogo = ALL_PLATFORM_LINKS.find(p => p.name === 'TikTok')?.iconUrl;
const appleMusicLogo = ALL_PLATFORM_LINKS.find(p => p.name === 'Apple Music')?.iconUrl;
const soundcloudLogo = ALL_PLATFORM_LINKS.find(p => p.name === 'SoundCloud')?.iconUrl;
const mixcloudLogo = ALL_PLATFORM_LINKS.find(p => p.name === 'Mixcloud')?.iconUrl;
const twitterLogo = ALL_PLATFORM_LINKS.find(p => p.name === 'X')?.iconUrl;

// Animated Underline for the section header
const AnimatedUnderline = () => (
    <svg className="w-48 h-2 mt-2" viewBox="0 0 200 8" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4 4 C 50 8, 150 -2, 196 4" stroke="url(#line-gradient)" strokeWidth="4" strokeLinecap="round" />
        <defs>
            <linearGradient id="line-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="hsl(var(--primary))" />
                <stop offset="100%" stopColor="hsl(var(--accent))" />
            </linearGradient>
        </defs>
    </svg>
);

// Impact Section Component
export default function ImpactSection() {
  const [isVisible, setIsVisible] = React.useState(false);

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    const section = document.getElementById('impact');
    if (section) observer.observe(section);

    return () => {
        if(section) {
            observer.unobserve(section)
        }
    };
  }, []);

  return (
    <section id="impact" className="w-full py-16 px-4 space-y-8 bg-black/50 relative overflow-hidden">
      <div className="absolute inset-0 bg-[#0A0A0A] z-0"/>
        <div className="absolute inset-0 z-[-1] parallax-bg" style={{
          backgroundImage: `
            radial-gradient(circle at 10% 20%, hsl(var(--primary) / 0.1), transparent 30%),
            radial-gradient(circle at 90% 80%, hsl(var(--accent) / 0.1), transparent 30%)
          `,
          filter: 'blur(60px)',
          opacity: 0.2,
        }}/>
         <div className="absolute inset-0 opacity-[0.02] bg-[url('data:image/svg+xml,<svg_xmlns="http://www.w3.org/2000/svg"_viewBox="0_0_32_32"_width="32"_height="32"_fill="none"><path_d="M0_32_L32_0_M-4_4_L4_-4_M28_36_L36_28"_stroke="white"/></svg>')]"/>
      
      <div className="relative z-10 space-y-12">
        {/* Section Header */}
        <div className="space-y-2 text-center flex flex-col items-center">
            <h2 className="text-4xl font-bold text-white text-gradient">
                Impact & Reach
            </h2>
            <p className="text-lg text-foreground/60 max-w-prose">
                Global Streaming & Engagement Metrics
            </p>
            <AnimatedUnderline />
        </div>


        {/* Platform Cards Container */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 md:gap-6 animate-stagger-in">
          
          {/* Spotify Card */}
          <div className="md:col-span-2 lg:col-span-3">
            <PlatformCard
              name="Spotify"
              logo={spotifyLogo}
              link="https://open.spotify.com/artist/4xukSlub7BM65K97FD4EAF"
              color="#1DB954"
              stats={[
                { label: "Monthly Listeners", value: 3573 },
                { label: "Followers", value: 333 },
                { label: "Popularity", value: 12, suffix: "%" },
                { label: "Global Rank", value: "506K+" },
                { label: "Total Playlists", value: 29 },
                { label: "Playlist Reach", value: "306K" }
              ]}
              tracks={[
                { name: "Rejea", percentage: 21 },
                { name: "Likizo", percentage: 16 },
                { name: "Nawe", percentage: 13 },
                { name: "Running", percentage: 12 },
                { name: "Hakuna Kulala", percentage: 7 },
                { name: "Kilengeta", percentage: 7 },
                { name: "Tucheze", percentage: 1 },
                { name: "Tough Love – Outro", percentage: 4 },
                { name: "Rejea – Instrumental", percentage: 3 },
                { name: "Kilengeta (Instrumental Mix)", percentage: 2 }
              ]}
              isVisible={isVisible}
            />
          </div>

          {/* Shazam Card */}
          <div className="md:col-span-2 lg:col-span-2">
            <PlatformCard
              name="Shazam"
              logo="https://res.cloudinary.com/da5j0zjok/image/upload/v1764356010/shazam-seeklogo_xc7ahw.png"
              link={null}
              color="#0088FF"
              stats={[
                { label: "Total Shazams", value: 3400 }
              ]}
              tracks={[
                { name: "Rejea", value: 2095 },
                { name: "Hakuna Kulala", value: 431 },
                { name: "Running", value: 423 },
                { name: "Likizo", value: 254 },
                { name: "Nawe", value: 112 },
                { name: "Kilengeta", value: 43 },
                { name: "Tucheze", value: 27 },
                { name: "Tough Love – Outro", value: 14 },
                { name: "Rejea – Instrumental", value: 1 }
              ]}
              isVisible={isVisible}
            />
          </div>
          
          {/* TikTok Card */}
          <div className="lg:row-span-2">
            <PlatformCard
              name="TikTok"
              logo={tiktokLogo}
              link="https://www.tiktok.com/@bignyagz"
              color="#FE2C55"
              secondaryColor="#25F4EE"
              stats={[
                { label: "Views", value: "100K+" },
                { label: "Likes", value: "5,000+" },
                { label: "Comments", value: "250+" },
                { label: "Shares", value: "750+" }
              ]}
              topVideos={["Rejea – Instrumental", "Hakuna Kulala", "Running", "Kilengeta", "Nawe"]}
              isVisible={isVisible}
            />
          </div>

          {/* Apple Music Card */}
          <div>
            <PlatformCard
              name="Apple Music"
              logo={appleMusicLogo}
              link="https://music.apple.com/gb/artist/big-nyagz/1780787563"
              color="#FA243C"
              stats={[
                { label: "Charts Total", value: 2 },
                { label: "Countries", value: 2 },
                { label: "iTunes Charts", value: 5 },
                { label: "Playlists", value: 2 }
              ]}
              tracks={[
                { name: "Tough Love – Outro" },
                { name: "Nawe" }
              ]}
              isVisible={isVisible}
            />
          </div>

          {/* Radio Plays Card */}
          <div>
            <PlatformCard
              name="Radio Plays"
              logo={null}
              link={null}
              color="#FFB84D"
              stats={[
                { label: "Total Plays", value: "25+" },
                { label: "Radio Stations", value: "10+" }
              ]}
              isVisible={isVisible}
            />
          </div>

          {/* SoundCloud Card */}
          <div>
            <PlatformCard
              name="SoundCloud"
              logo={soundcloudLogo}
              link="https://soundcloud.com/nick-wandere"
              color="#FF5500"
              stats={[
                { label: "Streams", value: 104, icon: 'Radio' },
                { label: "Favorites", value: 12, icon: 'Heart' },
                { label: "Reposts", value: 1, icon: 'RefreshCw' },
                { label: "Followers", value: 3, icon: 'UserPlus' }
              ]}
              engagement={12.5}
              isVisible={isVisible}
            />
          </div>

          {/* Mixcloud Card */}
          <div>
            <PlatformCard
              name="Mixcloud"
              logo={mixcloudLogo}
              link="https://www.mixcloud.com/Bignyagz/"
              color="#FF6600"
              isPresentationOnly={true}
              title="DJ Mixes & Sets"
              subtitle="Listen to the latest mixes."
              isVisible={isVisible}
            />
          </div>
          
          {/* Twitter/X Card */}
          <div>
            <PlatformCard
              name="X"
              logo={twitterLogo}
              link="https://x.com/bignyagz"
              color="#FFFFFF"
              isPresentationOnly={true}
              title="Follow for Updates"
              subtitle="Stay connected with the latest news, show announcements, and behind-the-scenes content."
              isVisible={isVisible}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
