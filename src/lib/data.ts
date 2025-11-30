
import type { SocialLink } from './types';

export const SOCIAL_MEDIA_LINKS: SocialLink[] = [];

export const MUSIC_PLATFORM_LINKS: SocialLink[] = [];

export const ALL_PLATFORM_LINKS: SocialLink[] = [...SOCIAL_MEDIA_LINKS, ...MUSIC_PLATFORM_LINKS];


export const NAV_LINKS = [
  { id: 'home', name: 'Home' },
  { id: 'about', name: 'About' },
  { id: 'connect', name: 'Connect' },
  { id: 'impact', name: 'Impact' },
  { id: 'music', name: 'Music' },
  { id: 'contact', name: 'Contact' },
];
