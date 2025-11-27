
import { Instagram, Youtube, Facebook } from 'lucide-react';
import { SoundcloudIcon, SpotifyIcon, TikTokIcon, XIcon, AppleMusicIcon } from '@/components/icons';
import type { SocialLink } from './types';

export const SOCIAL_LINKS: SocialLink[] = [
  { name: 'Instagram', url: '#', Icon: Instagram, color: '#E4405F' },
  { name: 'TikTok', url: '#', Icon: TikTokIcon, color: '#00F2EA' },
  { name: 'X', url: '#', Icon: XIcon, color: '#FFFFFF' },
  { name: 'SoundCloud', url: '#', Icon: SoundcloudIcon, color: '#FF5500' },
  { name: 'Spotify', url: '#', Icon: SpotifyIcon, color: '#1DB954' },
  { name: 'AppleMusic', url: '#', Icon: AppleMusicIcon, color: '#FA586A' },
  { name: 'YouTube', url: '#', Icon: Youtube, color: '#FF0000' },
  { name: 'Facebook', url: '#', Icon: Facebook, color: '#1877F2' },
];

export const NAV_LINKS = [
  { id: 'home', name: 'Home' },
  { id: 'biography', name: 'Biography' },
  { id: 'live-moments', name: 'Live' },
  { id: 'releases', name: 'Music' },
  { id: 'events', name: 'Events' },
  { id: 'streaming', name: 'Streaming' },
];
