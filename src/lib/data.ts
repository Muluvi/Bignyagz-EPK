
import { Instagram, Youtube, Facebook, Linkedin, LucideProps } from 'lucide-react';
import { SoundcloudIcon, SpotifyIcon, TikTokIcon, XIcon, AppleMusicIcon } from '@/components/icons';
import type { SocialLink } from './types';
import { MixcloudIcon } from '@/components/icons';

export const SOCIAL_LINKS: SocialLink[] = [
  { name: 'Instagram', url: '#', Icon: Instagram, color: '#E4405F' },
  { name: 'TikTok', url: 'https://tr.ee/3LcSJQ3MNr', Icon: TikTokIcon, color: '#00F2EA' },
  { name: 'X', url: 'https://tr.ee/yv2d1b4B7c', Icon: XIcon, color: '#FFFFFF' },
  { name: 'SoundCloud', url: 'https://tr.ee/QeRqbWqT0a', Icon: SoundcloudIcon, color: '#FF5500' },
  { name: 'Spotify', url: 'https://tr.ee/BOTGt4CXqO', Icon: SpotifyIcon, color: '#1DB954' },
  { name: 'AppleMusic', url: 'https://tr.ee/9EdFMRCk0Q', Icon: AppleMusicIcon, color: '#FA586A' },
  { name: 'YouTube', url: '#', Icon: Youtube, color: '#FF0000' },
  { name: 'Facebook', url: '#', Icon: Facebook, color: '#1877F2' },
  { name: 'LinkedIn', url: 'https://tr.ee/tMPK55nZvL', Icon: Linkedin, color: '#0A66C2' },
  { name: 'Mixcloud', url: 'https://tr.ee/kjZsePxdGc', Icon: MixcloudIcon, color: '#52AAD8' },
];

export const NAV_LINKS = [
  { id: 'home', name: 'Home' },
  { id: 'biography', name: 'Biography' },
  { id: 'live-moments', name: 'Live' },
  { id: 'releases', name: 'Music' },
  { id: 'events', name: 'Events' },
  { id: 'streaming', name: 'Streaming' },
];
