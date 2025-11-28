'use client';

import React from 'react';
import { ALL_PLATFORM_LINKS } from '@/lib/data';

const spotifyLogo = ALL_PLATFORM_LINKS.find(p => p.name === 'Spotify')?.iconUrl;
const tiktokLogo = ALL_PLATFORM_LINKS.find(p => p.name === 'TikTok')?.iconUrl;
const appleMusicLogo = ALL_PLATFORM_LINKS.find(p => p.name === 'Apple Music')?.iconUrl;
const soundcloudLogo = ALL_PLATFORM_LINKS.find(p => p.name === 'SoundCloud')?.iconUrl;
const mixcloudLogo = ALL_PLATFORM_LINKS.find(p => p.name === 'Mixcloud')?.iconUrl;
const twitterLogo = ALL_PLATFORM_LINKS.find(p => p.name === 'X')?.iconUrl;

// Platform Card Component with animations and visual effects
function PlatformCard({ name, logo, link, color, stats, tracks, topVideos, isVisible }) {
  const [counts, setCounts] = React.useState({});
  const cardRef = React.useRef(null);
  const [isCardVisible, setIsCardVisible] = React.useState(false);

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsCardVisible(true);
          }
        });
      },
      { threshold: 0.2 }
    );

    if (cardRef.current) observer.observe(cardRef.current);
    return () => {
      if(cardRef.current) {
        observer.unobserve(cardRef.current)
      }
    };
  }, []);

  // Count-up animation
  React.useEffect(() => {
    if (!isCardVisible) return;

    stats.forEach((stat, index) => {
      if (typeof stat.value === 'number') {
        let start = 0;
        const end = stat.value;
        const duration = 1500;
        // Avoid division by zero if duration is short
        const increment = duration > 0 ? end / (duration / 16) : end;

        if (increment > 0) {
            const timer = setInterval(() => {
              start += increment;
              if (start >= end) {
                setCounts(prev => ({ ...prev, [index]: end }));
                clearInterval(timer);
              } else {
                setCounts(prev => ({ ...prev, [index]: Math.floor(start) }));
              }
            }, 16);
            return () => clearInterval(timer);
        } else {
            setCounts(prev => ({...prev, [index]: end}));
        }
        
      }
    });
  }, [isCardVisible, stats]);

  const handleClick = () => {
    if (link) {
      window.open(link, '_blank', 'noopener,noreferrer');
    }
  };

  const isClickable = Boolean(link);

  return (
    <div
      ref={cardRef}
      onClick={handleClick}
      className={`relative p-6 rounded-xl backdrop-blur-lg transition-all duration-300 ${
        isCardVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
      } ${isClickable ? 'cursor-pointer hover:scale-[1.02] active:scale-[0.98]' : 'cursor-default'}`}
      style={{
        background: `linear-gradient(135deg, rgba(${parseInt(color.slice(1,3), 16)}, ${parseInt(color.slice(3,5), 16)}, ${parseInt(color.slice(5,7), 16)}, 0.1) 0%, rgba(0,0,0,0.6) 100%)`,
        border: `2px solid ${color}30`,
        boxShadow: `0 8px 32px ${color}20, inset 0 1px 0 ${color}20`
      }}
    >
      {/* Glow effect */}
      <div
        className="absolute inset-0 rounded-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 pointer-events-none"
        style={{
          background: `radial-gradient(circle at center, ${color}15, transparent 70%)`,
          filter: 'blur(20px)'
        }}
      />

      {/* Logo */}
      {logo && (
        <div className="flex items-center justify-center mb-4">
          <img
            src={logo}
            alt={`${name} logo`}
            className="h-8 w-auto object-contain animate-pulse"
            style={{
              filter: `drop-shadow(0 0 10px ${color}60)`
            }}
          />
        </div>
      )}

      {/* Platform Name */}
      <h3 className="text-2xl font-bold text-center mb-6" style={{ color }}>
        {name}
      </h3>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        {stats.map((stat, index) => (
          <div key={index} className="text-center">
            <div className="text-2xl font-bold mb-1" style={{ color }}>
              {typeof stat.value === 'number' ? (counts[index] || 0).toLocaleString() : stat.value}
              {stat.suffix || ''}
            </div>
            <div className="text-xs text-gray-400">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Track Progress Bars */}
      {tracks && tracks.length > 0 && (
        <div className="space-y-2 mt-6">
          <h4 className="text-sm font-semibold text-gray-300 mb-3">
            {tracks[0].percentage !== undefined ? 'Top Tracks' : tracks[0].value !== undefined ? 'Most Shazamed' : 'Featured Tracks'}
          </h4>
          {tracks.slice(0, 5).map((track, index) => (
            <div key={index} className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-gray-300 truncate pr-2">{track.name}</span>
                {track.percentage !== undefined && (
                  <span style={{ color }}>{track.percentage}%</span>
                )}
                {track.value !== undefined && (
                  <span style={{ color }}>{track.value.toLocaleString()}</span>
                )}
              </div>
              {(track.percentage !== undefined || track.value !== undefined) && (
                <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-1000 ease-out"
                    style={{
                      width: isCardVisible ? `${track.percentage || (track.value / 2095 * 100)}%` : '0%',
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

      {/* Top Videos */}
      {topVideos && topVideos.length > 0 && (
        <div className="space-y-2 mt-6">
          <h4 className="text-sm font-semibold text-gray-300 mb-3">Top Videos</h4>
          {topVideos.map((video, index) => (
            <div key={index} className="flex items-center space-x-2 text-sm text-gray-300">
              <span className="text-xs" style={{ color }}>♪</span>
              <span>{video}</span>
            </div>
          ))}
        </div>
      )}

      {/* Click indicator for clickable cards */}
      {isClickable && (
        <div className="absolute top-4 right-4 text-xs text-gray-500 opacity-0 group-hover:opacity-100 transition-opacity">
          ↗
        </div>
      )}
    </div>
  );
}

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
            observer.unobserve(section);
        }
    }
  }, []);

  return (
    <section id="impact" className="w-full py-16 px-4 space-y-8 bg-black/50 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 to-black/40 z-0" />
      
      {/* Section Header */}
      <div className="relative z-10 text-center mb-12">
        <h2 className="text-4xl font-bold mb-2 bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 bg-clip-text text-transparent">
          Impact & Reach
        </h2>
        <p className="text-gray-400 text-lg">Global Streaming & Engagement Metrics</p>
      </div>

      {/* Platform Cards Container */}
      <div className="relative z-10 space-y-6 max-w-2xl mx-auto">
        
        {/* Spotify Card */}
        <PlatformCard
          name="Spotify"
          logo={spotifyLogo}
          link="https://open.spotify.com/artist/4xukSlub7BM65K97FD4EAF"
          color="#1DB954"
          stats={[
            { label: "Monthly Listeners", value: 3573 },
            { label: "Followers", value: 333 },
            { label: "Popularity", value: 12, suffix: "%" },
            { label: "Global Rank", value: "#506K+" },
            { label: "Playlists", value: 29 },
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

        {/* Shazam Card */}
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

        {/* TikTok Card */}
        <PlatformCard
          name="TikTok"
          logo={tiktokLogo}
          link="https://www.tiktok.com/@bignyagz"
          color="#FE2C55"
          stats={[
            { label: "Views", value: "100K+" },
            { label: "Likes", value: "5,000+" },
            { label: "Comments", value: "250+" },
            { label: "Shares", value: "750+" },
            { label: "Creator Reach", value: "100K+" },
            { label: "Videos", value: "50+" }
          ]}
          topVideos={["Rejea – Instrumental", "Hakuna Kulala", "Running", "Kilengeta", "Nawe"]}
          isVisible={isVisible}
        />

        {/* Apple Music Card */}
        <PlatformCard
          name="Apple Music"
          logo={appleMusicLogo}
          link="https://music.apple.com/gb/artist/big-nyagz/1780787563"
          color="#FA243C"
          stats={[
            { label: "Charts", value: 2 },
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

        {/* Radio Plays Card */}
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

        {/* SoundCloud Card */}
        <PlatformCard
          name="SoundCloud"
          logo={soundcloudLogo}
          link="https://soundcloud.com/nick-wandere"
          color="#FF5500"
          stats={[
            { label: "Streams", value: 104 },
            { label: "Favorites", value: 12 },
            { label: "Reposts", value: 1 },
            { label: "Followers", value: 3 },
            { label: "Engagement", value: 12.5, suffix: "%" }
          ]}
          tracks={[
            { name: "Rejea – Dj Mura K.E, Big Nyagz, Coster Oiwang" }
          ]}
          isVisible={isVisible}
        />

        {/* Mixcloud Card */}
        <PlatformCard
          name="Mixcloud"
          logo={mixcloudLogo}
          link="https://www.mixcloud.com/Bignyagz/"
          color="#FF6600"
          stats={[
            { label: "DJ Mixes & Sets", value: "Listen Now" }
          ]}
          isVisible={isVisible}
        />

        {/* Twitter/X Card */}
        <PlatformCard
          name="Twitter/X"
          logo={twitterLogo}
          link="https://x.com/bignyagz"
          color="#FFFFFF"
          stats={[
            { label: "Follow for Updates", value: "" }
          ]}
          isVisible={isVisible}
        />
      </div>
    </section>
  );
}
