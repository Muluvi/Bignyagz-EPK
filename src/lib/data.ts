
import { Instagram, Youtube, Facebook, Linkedin } from 'lucide-react';
import { SoundcloudIcon, SpotifyIcon, TikTokIcon, XIcon, AppleMusicIcon } from '@/components/icons';
import type { SocialLink } from './types';
import { MixcloudIcon } from '@/components/icons';

export const SOCIAL_MEDIA_LINKS: SocialLink[] = [
  { name: 'Instagram', url: 'https://www.instagram.com/bignyagz/', Icon: Instagram },
  { name: 'TikTok', url: 'https://tr.ee/3LcSJQ3MNr', Icon: TikTokIcon },
  { name: 'X', url: 'https://tr.ee/yv2d1b4B7c', Icon: XIcon },
  { name: 'YouTube', url: 'https://www.youtube.com/@BigNyagz', Icon: Youtube },
  { name: 'Facebook', url: 'https://web.facebook.com/bignyagz', Icon: Facebook },
  { name: 'LinkedIn', url: 'https://tr.ee/tMPK55nZvL', Icon: Linkedin },
];

export const MUSIC_PLATFORM_LINKS: SocialLink[] = [
  { name: 'SoundCloud', url: 'https://tr.ee/QeRqbWqT0a', Icon: SoundcloudIcon },
  { name: 'Spotify', url: 'https://tr.ee/BOTGt4CXqO', Icon: SpotifyIcon },
  { name: 'AppleMusic', url: 'https://tr.ee/9EdFMRCk0Q', Icon: AppleMusicIcon },
  { name: 'Mixcloud', url: 'https://tr.ee/kjZsePxdGc', Icon: MixcloudIcon },
];

export const NAV_LINKS = [
  { id: 'home', name: 'Home' },
  { id: 'biography', name: 'Biography' },
  { id: 'connect', name: 'Connect' },
  { id: 'figures', name: 'Figures' },
  { id: 'releases', name: 'Music' },
  { id: 'affiliations', name: 'Affiliations' },
  { id: 'events', name: 'Events' },
  { id: 'contact', name: 'Contact' },
];
