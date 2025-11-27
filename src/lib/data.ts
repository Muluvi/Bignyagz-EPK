
import { Instagram, Youtube, Facebook } from 'lucide-react';
import { SoundcloudIcon, SpotifyIcon, TikTokIcon, XIcon } from '@/components/icons';
import type { SocialLink } from './types';

export const SOCIAL_LINKS: SocialLink[] = [
  { name: 'Instagram', url: '#', Icon: Instagram },
  { name: 'TikTok', url: '#', Icon: TikTokIcon },
  { name: 'X', url: '#', Icon: XIcon },
  { name: 'SoundCloud', url: '#', Icon: SoundcloudIcon },
  { name: 'Spotify', url: '#', Icon: SpotifyIcon },
  { name: 'YouTube', url: '#', Icon: Youtube },
  { name: 'Facebook', url: '#', Icon: Facebook },
];
