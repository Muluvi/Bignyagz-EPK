
'use client';
import React from 'react';
import { ScrollReveal } from '@/components/ui/scroll-reveal';
import { ALL_PLATFORM_LINKS } from '@/lib/data';
import Image from 'next/image';
import { useEffect, useState, useRef } from 'react';
import type { SocialLink } from '@/lib/types';

// Platform Card Component with animations and visual effects
function PlatformCard({ name, logo, link, color, stats, tracks, topVideos, isVisible, index }: { name: string, logo: any, link: string | null, color: string, stats: any[], tracks?: any[], topVideos?: string[], isVisible: boolean, index: number }) {
  const [counts, setCounts] = React.useState<{ [key: number]: number }>({});
  const cardRef = React.useRef<HTMLDivElement>(null);
  const [isCardVisible, setIsCardVisible] = React.useState(false);

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsCardVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    if (cardRef.current) observer.observe(cardRef.current);
    return () => {
      if(cardRef.current) observer.unobserve(cardRef.current)
    };
  }, []);

  // Count-up animation
  React.useEffect(() => {
    if (!isCardVisible) return;

    stats.forEach((stat, idx) => {
      if (typeof stat.value === 'number') {
        let start = 0;
        const end = stat.value;
        const duration = 1500;
        const frameRate = 60;
        const totalFrames = Math.round(duration / (1000 / frameRate));
        const increment = end / totalFrames;

        const timer = setInterval(() => {
          start += increment;
          if (start >= end) {
            setCounts(prev => ({ ...prev, [idx]: end }));
            clearInterval(timer);
          } else {
            setCounts(prev => ({ ...prev, [idx]: Math.floor(start) }));
          }
        }, 16);

        return () => clearInterval(timer);
      }
    });
  }, [isCardVisible, stats]);

  const handleClick = () => {
    if (link && navigator.vibrate) {
        navigator.vibrate(50);
    }
    if (link) {
      window.open(link, '_blank', 'noopener,noreferrer');
    }
  };

  const isClickable = Boolean(link);

  return (
    <ScrollReveal
        ref={cardRef}
        onClick={handleClick}
        className={`relative p-6 rounded-xl backdrop-blur-lg transition-all duration-300 ${
            isClickable ? 'cursor-pointer hover:scale-[1.02] active:scale-[0.98]' : 'cursor-default'
        }`}
        style={{
            background: `linear-gradient(135deg, ${color}1A 0%, #00000099 100%)`,
            border: `2px solid ${color}30`,
            boxShadow: `0 8px 32px ${color}20, inset 0 1px 0 ${color}20`,
            animationDelay: `${index * 150}ms`,
        }}
    >
        <div
            className="absolute inset-0 rounded-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 pointer-events-none"
            style={{
                background: `radial-gradient(circle at center, ${color}26, transparent 70%)`,
                filter: 'blur(20px)'
            }}
        />

        {logo && (
            <div className="flex items-center justify-center mb-4">
                <Image
                    src={logo}
                    alt={`${name} logo`}
                    className="h-8 w-auto object-contain"
                    style={{
                        filter: `drop-shadow(0 0 10px ${color}99)`
                    }}
                    unoptimized
                    width={100}
                    height={32}
                />
            </div>
        )}
        
        {!logo && name === "Radio Plays" && (
            <div className="flex items-center justify-center mb-4">
                <svg className="h-8 w-8" style={{ color, filter: `drop-shadow(0 0 10px ${color}99)` }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="2"></circle>
                    <path d="M16.24 7.76a6 6 0 0 1 0 8.49m-8.48 0a6 6 0 0 1 0-8.49m11.31-2.82a10 10 0 0 1 0 14.14m-14.14 0a10 10 0 0 1 0-14.14"></path>
                </svg>
            </div>
        )}

        <h3 className="text-2xl font-bold text-center mb-6" style={{ color }}>
            {name}
        </h3>

        <div className="grid grid-cols-2 gap-4 mb-6">
            {stats.map((stat, idx) => (
                <div key={idx} className="text-center">
                    <div className="text-2xl font-bold mb-1" style={{ color }}>
                        {typeof stat.value === 'number' ? (counts[idx] !== undefined ? counts[idx].toLocaleString() : 0) : stat.value}
                        {stat.suffix || ''}
                    </div>
                    <div className="text-xs text-gray-400">{stat.label}</div>
                </div>
            ))}
        </div>

        {tracks && tracks.length > 0 && (
            <div className="space-y-2 mt-6">
                <h4 className="text-sm font-semibold text-gray-300 mb-3 flex items-center">
                    {tracks[0].percentage !== undefined ? 'Top Tracks' : tracks[0].value !== undefined ? 'Most Shazamed' : 'Featured Tracks'}
                    {name === 'Shazam' && tracks[0].name === 'Rejea' && 
                        <svg className="w-4 h-4 ml-2 text-yellow-400" fill="currentColor" viewBox="0 0 20 20"><path d="M10 1.155l2.45 4.965 5.485.797-3.97 3.87.94 5.465-4.905-2.58-4.905 2.58.94-5.465-3.97-3.87 5.485-.797L10 1.155z"></path></svg>
                    }
                </h4>
                {tracks.slice(0, 5).map((track, trackIdx) => (
                    <div key={trackIdx} className="space-y-1">
                        <div className="flex justify-between text-xs">
                            <span className="text-gray-300 truncate pr-2">{track.name}</span>
                            {track.percentage !== undefined && (
                                <span style={{ color }}>{track.percentage}%</span>
                            )}
                            {track.value !== undefined && (
                                <span style={{ color }}>{track.value.toLocaleString()}</span>
                            )}
                        </div>
                        {(track.percentage !== undefined || (name === 'Shazam' && typeof track.value === 'number' && tracks.length > 0 && typeof tracks[0].value === 'number' && tracks[0].value > 0)) && (
                            <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                                <div
                                    className="h-full rounded-full transition-all duration-1000 ease-out"
                                    style={{
                                        width: isCardVisible ? `${track.percentage || (track.value / (tracks.reduce((acc: number, t: any) => acc + (t.value || 0), 0) || 1) * 100)}%` : '0%',
                                        background: `linear-gradient(90deg, ${color} 0%, ${color}80 100%)`,
                                        boxShadow: `0 0 10px ${color}60`
                                    }}
                                />
                            </div>
                        )}
                    </div>
                ))}
            </div>
        )}

        {topVideos && topVideos.length > 0 && (
            <div className="space-y-2 mt-6">
                <h4 className="text-sm font-semibold text-gray-300 mb-3">Top Videos</h4>
                {topVideos.map((video, videoIdx) => (
                    <div key={videoIdx} className="flex items-center space-x-2 text-sm text-gray-300">
                        <span className="text-xs" style={{ color }}>♪</span>
                        <span>{video}</span>
                    </div>
                ))}
            </div>
        )}
        
        {isClickable && (
            <div className="absolute top-4 right-4 text-xs text-gray-500 opacity-0 group-hover:opacity-100 transition-opacity">
                ↗
            </div>
        )}
    </ScrollReveal>
  );
}


function ConnectMarquee() {
  const [shuffledLinks, setShuffledLinks] = useState<SocialLink[]>([]);
  const isMounted = useRef(false);

  useEffect(() => {
    if (!isMounted.current) {
        const shuffled = [...ALL_PLATFORM_LINKS].sort(() => Math.random() - 0.5);
        setShuffledLinks([...shuffled, ...shuffled]);
        isMounted.current = true;
    }
  }, []);

  if (shuffledLinks.length === 0) {
    return null; // Or a loading skeleton
  }

  return (
    <div className="relative w-full overflow-hidden mask-image-lr py-4">
      <div className="flex w-max animate-marquee">
        {shuffledLinks.map((item, index) => (
          <a
            key={`${item.name}-${index}`}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mx-12 flex-shrink-0 h-24 w-48 flex items-center justify-center group transition-all duration-300"
            aria-label={item.name}
          >
            <Image
                src={item.iconUrl || ''}
                alt={`${item.name} logo`}
                width={160}
                height={60}
                className="object-contain max-h-16 w-auto transition-transform duration-300 group-hover:scale-110"
                unoptimized
            />
            <div 
              className="absolute inset-0 rounded-full transition-all duration-300 opacity-0 group-hover:opacity-100"
              style={{
                boxShadow: `0 0 40px 8px ${item.color || 'hsl(var(--primary))'}`
              }} 
            />
          </a>
        ))}
      </div>
    </div>
  );
}

const AnimatedUnderline = () => (
    <svg className="w-48 h-2 mt-2" viewBox="0 0 200 8" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4 4 C 50 8, 150 -2, 196 4" stroke="url(#line-gradient)" strokeWidth="4" strokeLinecap="round" className="path-animation" />
        <defs>
            <linearGradient id="line-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="hsl(var(--primary))" />
                <stop offset="100%" stopColor="hsl(var(--accent))" />
            </linearGradient>
        </defs>
        <style jsx>{`
            .path-animation {
                stroke-dasharray: 200;
                stroke-dashoffset: 200;
                animation: draw-line 1.5s 0.5s ease-out forwards;
            }
            @keyframes draw-line {
                to {
                    stroke-dashoffset: 0;
                }
            }
        `}</style>
    </svg>
);


export default function ConnectSection() {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef<HTMLElement>(null);


    useEffect(() => {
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

        if (sectionRef.current) observer.observe(sectionRef.current);

        return () => {
            if (sectionRef.current) observer.unobserve(sectionRef.current);
        };
    }, []);

    const platformData = [
        {
          name: "Spotify",
          logo: "https://res.cloudinary.com/da5j0zjok/image/upload/v1764344747/Spotify_Full_Logo_RGB_White_nsm8yk.png",
          link: "https://open.spotify.com/artist/4xukSlub7BM65K97FD4EAF",
          color: "#1DB954",
          stats: [
            { label: "Monthly Listeners", value: 3573 },
            { label: "Followers", value: 333 },
            { label: "Popularity", value: 12, suffix: "%" },
            { label: "Global Rank", value: "#506K+" },
            { label: "Playlists", value: 29 },
            { label: "Playlist Reach", value: "306K" }
          ],
          tracks: [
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
          ]
        },
        {
          name: "Shazam",
          logo: "https://res.cloudinary.com/da5j0zjok/image/upload/v1764356010/shazam-seeklogo_xc7ahw.png",
          link: null,
          color: "#0088FF",
          stats: [
            { label: "Total Shazams", value: 3400 }
          ],
          tracks: [
            { name: "Rejea", value: 2095 },
            { name: "Hakuna Kulala", value: 431 },
            { name: "Running", value: 423 },
            { name: "Likizo", value: 254 },
            { name: "Nawe", value: 112 },
            { name: "Kilengeta", value: 43 },
            { name: "Tucheze", value: 27 },
            { name: "Tough Love – Outro", value: 14 },
            { name: "Rejea – Instrumental", value: 1 }
          ]
        },
        {
          name: "TikTok",
          logo: "https://res.cloudinary.com/da5j0zjok/image/upload/v1763657294/TikTok-logo-CMYK-Tag_ddny1w.png",
          link: "https://www.tiktok.com/@bignyagz",
          color: "#FE2C55",
          stats: [
            { label: "Views", value: "100K+" },
            { label: "Likes", value: "5,000+" },
            { label: "Comments", value: "250+" },
            { label: "Shares", value: "750+" },
            { label: "Creator Reach", value: "100K+" },
            { label: "Videos", value: "50+" }
          ],
          topVideos: ["Rejea – Instrumental", "Hakuna Kulala", "Running", "Kilengeta", "Nawe"]
        },
        {
          name: "Apple Music",
          logo: "https://res.cloudinary.com/da5j0zjok/image/upload/v1764345023/Apple_Music_Icon_13_ci6kxs.jpg",
          link: "https://music.apple.com/gb/artist/big-nyagz/1780787563",
          color: "#FA243C",
          stats: [
            { label: "Charts", value: 2 },
            { label: "Countries", value: 2 },
            { label: "iTunes Charts", value: 5 },
            { label: "Playlists", value: 2 }
          ],
          tracks: [
            { name: "Tough Love – Outro" },
            { name: "Nawe" }
          ]
        },
        {
          name: "Radio Plays",
          logo: null,
          link: null,
          color: "#FFB84D",
          stats: [
            { label: "Total Plays", value: "25+" },
            { label: "Radio Stations", value: "10+" }
          ]
        },
        {
          name: "SoundCloud",
          logo: "https://res.cloudinary.com/da5j0zjok/image/upload/v1763657618/6862469207e5d6b29127bc31_791ac3ab0dddebdbe93c67a87e9cdd28_cloudmark-white-transparent_fs4zcw.png",
          link: "https://soundcloud.com/nick-wandere",
          color: "#FF5500",
          stats: [
            { label: "Streams", value: 104 },
            { label: "Favorites", value: 12 },
            { label: "Reposts", value: 1 },
            { label: "Followers", value: 3 },
            { label: "Engagement", value: 12.5, suffix: "%" }
          ],
          tracks: [
            { name: "Rejea – Dj Mura K.E, Big Nyagz, Coster Oiwang" }
          ]
        },
        {
          name: "Mixcloud",
          logo: "https://res.cloudinary.com/da5j0zjok/image/upload/v1763590483/Mixcloud_id4qW2-I7h_0_qokvrp.png",
          link: "https://www.mixcloud.com/Bignyagz/",
          color: "#FF6600",
          stats: [
            { label: "DJ Mixes & Sets", value: "Listen Now" }
          ],
        },
        {
          name: "Twitter/X",
          logo: "https://res.cloudinary.com/da5j0zjok/image/upload/v1763590344/X_idVRwaKp9b_4_vpw8j2.png",
          link: "https://x.com/bignyagz",
          color: "#FFFFFF",
          stats: [
            { label: "Follow for Updates", value: "" }
          ]
        }
    ];

  return (
    <section id="connect" ref={sectionRef} className="w-full py-16 px-4 space-y-12 bg-background">
      <ScrollReveal>
        <div className="space-y-4 text-center">
            <h2 className="font-headline text-3xl font-bold text-white">CONNECT WITH BIG NYAGZ</h2>
            <p className="text-base text-foreground/70 leading-relaxed max-w-prose mx-auto">
            Follow the journey and tune into the sound across social media and music platforms.
            </p>
        </div>
      </ScrollReveal>

      <div className="space-y-8">
        <ConnectMarquee />
      </div>

       <div className="relative z-10 space-y-12">
            <ScrollReveal className="space-y-2 text-center flex flex-col items-center">
                <h2 className="text-3xl md:text-4xl font-bold text-white text-gradient">
                    Impact & Reach
                </h2>
                <p className="text-lg text-foreground/60 max-w-prose">
                    Global Streaming & Engagement Metrics
                </p>
                <AnimatedUnderline />
            </ScrollReveal>

            <div className="relative z-10 space-y-6 max-w-4xl mx-auto">
                {platformData.map((platform, index) => (
                    <PlatformCard
                        key={platform.name}
                        index={index}
                        name={platform.name}
                        logo={platform.logo}
                        link={platform.link}
                        color={platform.color}
                        stats={platform.stats}
                        tracks={platform.tracks}
                        topVideos={platform.topVideos}
                        isVisible={isVisible}
                    />
                ))}
            </div>
        </div>
    </section>
  );
}

    