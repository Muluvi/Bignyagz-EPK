
import type { SocialLink } from './types';

export const SOCIAL_MEDIA_LINKS: SocialLink[] = [
  { name: 'Instagram', url: 'https://www.instagram.com/bignyagz/', iconUrl: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1763590396/Instagram_Symbol_Alternative_16_bgnyld.png', color: '#E4405F' },
  { name: 'TikTok', url: 'https://www.tiktok.com/@bignyagz', iconUrl: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1763657294/TikTok-logo-CMYK-Tag_ddny1w.png', color: '#00F2EA' },
  { name: 'X', url: 'https://x.com/bignyagz?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAb21jcAOWppMBpp8fzeL_XjI90QJUc-j2Wk_CMS7Qhct6x8tBmWiMpU7jVMBJNpVPiYuYtw', iconUrl: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1763590344/X_idVRwaKp9b_4_vpw8j2.png', color: '#FFFFFF' },
  { name: 'YouTube', url: 'https://www.youtube.com/@BigNyagz', iconUrl: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1763590521/YouTube_Logo_7_thummi.png', color: '#FF0000' },
  { name: 'Facebook', url: 'https://web.facebook.com/bignyagz', iconUrl: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1763590460/Facebook_Symbol_0_ifpgy9.png', color: '#1877F2' },
];

export const MUSIC_PLATFORM_LINKS: SocialLink[] = [
  { name: 'SoundCloud', url: 'https://m.soundcloud.com/nick-wandere?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAb21jcAOWpmkBpp8fzeL_XjI90QJUc-j2Wk_CMS7Qhct6x8tBmWiMpU7jVMBJNpVPiYuYtw', iconUrl: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1763657618/6862469207e5d6b29127bc31_791ac3ab0dddebdbe93c67a87e9cdd28_cloudmark-white-transparent_fs4zcw.png', color: '#FF5500' },
  { name: 'Spotify', url: 'https://open.spotify.com/artist/4xukSlub7BM65K97FD4EAF?si=OV5OBWOnQkWtWfwsUWSXDQ&nd=1&utm_medium=organic&product=open&%24full_url=https%3A%2F%2Fopen.spotify.com%2Fartist%2F4xukSlub7BM65K97FD4EAF%3Fsi%3DOV5OBWOnQkWtWfwsUWSXDQ&%24android_redirect_timeout=3000&feature=organic&_branch_match_id=1522982484006207695&_branch_referrer=H4sIAAAAAAAAA72NXWuDMBiFf028VKe2ZYMwWpwwxpBSOncnMR82GJPw5g1db%2Frbq4P9hcG5OJyHw3NB9OEly4J3qNUtZd6nRtspe%2FXgRORInZc2IUWlojF9BEMv64WUe1I0S1ac%2Fr25m5eJAeqAS6l%2B4nQycdgdPrebj%2BddU1dv%2B4aUTdCkrNuvTXvoWnucOuzUNZy703d9%2FFUxYwbGp3%2FQkWJrxUKfVi%2BzApwWPUihQXLsUc%2FSRaRlnueJkgwjSOpgZFbz5A5SSQBtx34Adw0S6LsNyEZg8wOOqEILVwEAAA%3D%3D&utm_source=ig&utm_content=link_in_bio&fbclid=PAb21jcAOWph4Bpp8fzeL_XjI90QJUc-j2Wk_CMS7Qhct6x8tBmWiMpU7jVMBJNpVPiYuYtw', iconUrl: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1764344747/Spotify_Full_Logo_RGB_White_nsm8yk.png', color: '#1DB954' },
  { name: 'Apple Music', url: 'https://music.apple.com/gb/artist/big-nyagz/1780787563?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAAaafH83i_14yPdECVHPo9lpPwjEu0IXLesfLQZlojKVO41TASTaVT4mLmLc', iconUrl: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1764345023/Apple_Music_Icon_13_ci6kxs.jpg', color: '#FA586A' },
  { name: 'Mixcloud', url: 'https://www.mixcloud.com/Bignyagz/?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAb21jcAOWprMBpp8fzeL_XjI90QJUc-j2Wk_CMS7Qhct6x8tBmWiMpU7jVMBJNpVPiYuYtw', iconUrl: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1763590483/Mixcloud_id4qW2-I7h_0_qokvrp.png', color: '#52AAD8' },
];

export const ALL_PLATFORM_LINKS: SocialLink[] = [...SOCIAL_MEDIA_LINKS, ...MUSIC_PLATFORM_LINKS].sort(() => Math.random() - 0.5);


export const NAV_LINKS = [
  { id: 'home', name: 'Home' },
  { id: 'about', name: 'About' },
  { id: 'connect', name: 'Connect' },
  { id: 'impact', name: 'Impact' },
  { id: 'music', name: 'Music' },
  { id: 'contact', name: 'Contact' },
];
