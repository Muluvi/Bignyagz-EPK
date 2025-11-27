import { SpotifyIcon, AppleMusicIcon, SoundcloudIcon } from "@/components/icons";

export type Release = {
  id: string;
  title: string;
  artist?: string;
  releaseDate: string;
  artwork: string;
  status: 'Released' | 'Upcoming' | 'In Production';
  featured?: boolean;
};

export const RELEASES: Release[] = [
  {
    id: 'hakuna-kulala',
    title: 'Hakuna Kulala',
    artist: 'feat. Nes Mburu',
    releaseDate: 'Released: October 2023',
    artwork: 'https://picsum.photos/seed/hknl/1000/1000',
    status: 'Released',
    featured: true,
  },
  {
    id: 'likizo',
    title: 'Likizo',
    releaseDate: 'Coming: Q4 2024',
    artwork: 'https://picsum.photos/seed/likizo/400/400',
    status: 'Upcoming',
  },
  {
    id: 'midnight-groove',
    title: 'Midnight Groove',
    artist: 'with DJ Mura KE',
    releaseDate: 'Released: June 2023',
    artwork: 'https://picsum.photos/seed/groove/300/300',
    status: 'Released',
  },
  {
    id: 'ardor-collab',
    title: 'TBD',
    artist: 'with Tina Ardor',
    releaseDate: 'In Production',
    artwork: 'https://picsum.photos/seed/ardor/300/300',
    status: 'In Production',
  },
  {
    id: 'nyumu-session',
    title: 'Zippie\'s Jam',
    artist: 'with Zippie Nyumu',
    releaseDate: 'Released: January 2024',
    artwork: 'https://picsum.photos/seed/nyumu/300/300',
    status: 'Released',
  },
  {
    id: 'savannah-sunrise',
    title: 'Savannah Sunrise',
    releaseDate: 'Coming: Q1 2025',
    artwork: 'https://picsum.photos/seed/savannah/300/300',
    status: 'Upcoming',
  },
];

export const STREAMING_PLATFORMS = [
    { name: 'Spotify', Icon: SpotifyIcon, url: 'https://tr.ee/bCrb4P--aY', className: 'bg-[#1DB954]/90 text-white hover:bg-[#1DB954]' },
    { name: 'Apple Music', Icon: AppleMusicIcon, url: 'https://tr.ee/bCrb4P--aY', className: 'bg-[#FA586A]/90 text-white hover:bg-[#FA586A]' },
    { name: 'SoundCloud', Icon: SoundcloudIcon, url: 'https://tr.ee/bCrb4P--aY', className: 'bg-[#FF5500]/90 text-white hover:bg-[#FF5500]' },
];
