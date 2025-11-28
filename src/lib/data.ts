
import type { SocialLink } from './types';

export const SOCIAL_MEDIA_LINKS: SocialLink[] = [
  { name: 'Instagram', url: 'https://www.instagram.com/bignyagz/', iconUrl: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1763590396/Instagram_Symbol_Alternative_16_bgnyld.png', color: '#E4405F' },
  { name: 'TikTok', url: 'https://tr.ee/3LcSJQ3MNr', iconUrl: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1763657294/TikTok-logo-CMYK-Tag_ddny1w.png', color: '#00F2EA' },
  { name: 'X', url: 'https://tr.ee/yv2d1b4B7c', iconUrl: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1763590344/X_idVRwaKp9b_4_vpw8j2.png', color: '#FFFFFF' },
  { name: 'YouTube', url: 'https://www.youtube.com/@BigNyagz', iconUrl: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1763590521/YouTube_Logo_7_thummi.png', color: '#FF0000' },
  { name: 'Facebook', url: 'https://web.facebook.com/bignyagz', iconUrl: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1763590460/Facebook_Symbol_0_ifpgy9.png', color: '#1877F2' },
];

export const MUSIC_PLATFORM_LINKS: SocialLink[] = [
  { name: 'SoundCloud', url: 'https://tr.ee/QeRqbWqT0a', iconUrl: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1763657618/6862469207e5d6b29127bc31_791ac3ab0dddebdbe93c67a87e9cdd28_cloudmark-white-transparent_fs4zcw.png', color: '#FF5500' },
  { name: 'Spotify', url: 'https://tr.ee/BOTGt4CXqO', iconUrl: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1764344747/Spotify_Full_Logo_RGB_White_nsm8yk.png', color: '#1DB954' },
  { name: 'Apple Music', url: 'https://music.apple.com/gb/artist/big-nyagz/1780787563?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAAaafH83i_14yPdECVHPo9lpPwjEu0IXLesfLQZlojKVO41TASTaVT4mLmLc', iconUrl: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1764345023/Apple_Music_Icon_13_ci6kxs.jpg', color: '#FA586A' },
  { name: 'Mixcloud', url: 'https://tr.ee/kjZsePxdGc', iconUrl: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1763590483/Mixcloud_id4qW2-I7h_0_qokvrp.png', color: '#52AAD8' },
];

export const ALL_PLATFORM_LINKS: SocialLink[] = [...SOCIAL_MEDIA_LINKS, ...MUSIC_PLATFORM_LINKS];


export const NAV_LINKS = [
  { id: 'home', name: 'Home' },
  { id: 'about', name: 'About' },
  { id: 'connect', name: 'Connect' },
  { id: 'impact', name: 'Impact' },
  { id: 'music', name: 'Music' },
  { id: 'contact', name: 'Contact' },
];
