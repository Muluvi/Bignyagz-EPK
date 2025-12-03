
import type { SocialLink } from './types';

export const SOCIAL_MEDIA_LINKS: SocialLink[] = [
  {
    name: 'Instagram',
    url: 'https://www.instagram.com/bignyagz',
    iconUrl: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1763590396/Instagram_Symbol_Alternative_16_bgnyld.png',
    color: '#E4405F',
  },
  {
    name: 'TikTok',
    url: 'https://www.tiktok.com/@karagita',
    iconUrl: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1763657294/TikTok-logo-CMYK-Tag_ddny1w.png',
    color: '#00F2EA',
  },
  {
    name: 'X',
    url: 'https://x.com/bignyagz',
    iconUrl: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1763590344/X_idVRwaKp9b_4_vpw8j2.png',
    color: '#FFFFFF',
  },
  {
    name: 'YouTube',
    url: 'https://youtube.com/channel/UCGp95EEAnZDtuOPEVmq1LLg',
    iconUrl: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1764351541/YouTube_Symbol_10_ijxyo2.png',
    color: '#FF0000',
  },
];

export const MUSIC_PLATFORM_LINKS: SocialLink[] = [
  {
    name: 'SoundCloud',
    url: 'https://m.soundcloud.com/nick-wandere',
    iconUrl: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1763657618/6862469207e5d6b29127bc31_791ac3ab0dddebdbe93c67a87e9cdd28_cloudmark-white-transparent_fs4zcw.png',
    color: '#FF5500',
  },
  {
    name: 'Spotify',
    url: 'https://open.spotify.com/artist/4xukSlub7BM65K97FD4EAF',
    iconUrl: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1764344747/Spotify_Primary_Logo_RGB_Green_hpueq3.png',
    color: '#1DB954',
  },
  {
    name: 'Apple Music',
    url: 'https://music.apple.com/gb/artist/big-nyagz/1780787563',
    iconUrl: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1764345023/Apple_Music_Symbol_5_s2idxq.png',
    color: '#FA586A',
  },
  {
    name: 'Mixcloud',
    url: 'https://www.mixcloud.com/Bignyagz/',
    iconUrl: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1763656816/icons8-mixcloud-100_x9cjwn.png',
    color: '#345579',
  },
];

export const ALL_PLATFORM_LINKS: SocialLink[] = [
  ...SOCIAL_MEDIA_LINKS,
  ...MUSIC_PLATFORM_LINKS,
];


export const NAV_LINKS = [
  { id: 'home', name: 'Home' },
  { id: 'about', name: 'About' },
  { id: 'collaborators', name: 'Partners' },
  { id: 'connect', name: 'Connect' },
  { id: 'music', name: 'Music' },
  { id: 'events-showcase', name: 'Events' },
  { id: 'contact', name: 'Contact' },
];
