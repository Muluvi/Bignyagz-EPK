

import { Users, Heart, Play } from "lucide-react";

export type PlatformStat = {
    value: number | string;
    label:string;
    icon?: React.ComponentType<{ className?: string }>;
};
  
export type Platform = {
    name: string;
    logoUrl: string;
    link?: string;
    color: string;
    stats: PlatformStat[];
    type: 'streaming' | 'social' | 'radio' | 'video';
    handle?: string;
};

export const PLATFORMS: Platform[] = [
    {
        name: 'Spotify',
        logoUrl: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1764344747/Spotify_Primary_Logo_RGB_Green_hpueq3.png',
        link: 'https://open.spotify.com/artist/4xukSlub7BM65K97FD4EAF',
        color: '#1DB954',
        stats: [
            { value: 80, label: 'Listeners', icon: Users },
            { value: 15, label: 'Followers', icon: Heart }
        ],
        type: 'streaming',
        handle: 'Big Nyagz'
    },
    {
        name: 'SoundCloud',
        logoUrl: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1763657618/6862469207e5d6b29127bc31_791ac3ab0dddebdbe93c67a87e9cdd28_cloudmark-white-transparent_fs4zcw.png',
        link: 'https://m.soundcloud.com/nick-wandere',
        color: '#FF5500',
        stats: [
            { value: 5, label: 'Followers', icon: Users },
            { value: 100, label: 'Plays', icon: Play }
        ],
        type: 'streaming',
        handle: 'nick-wandere'
    },
    {
        name: 'Apple Music',
        logoUrl: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1764345023/Apple_Music_Symbol_5_s2idxq.png',
        link: 'https://music.apple.com/gb/artist/big-nyagz/1780787563',
        color: '#FA243C',
        stats: [
            { value: 50, label: 'Listeners', icon: Users }
        ],
        type: 'streaming',
        handle: 'Big Nyagz'
    },
    {
        name: 'YouTube',
        logoUrl: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1764351541/YouTube_Logo_8_f2td7p.webp',
        link: 'https://youtube.com/channel/UCGp95EEAnZDtuOPEVmq1LLg',
        color: '#FF0000',
        stats: [
            { value: 12, label: 'Subscribers', icon: Users },
            { value: 900, label: 'Total Views', icon: Play }
        ],
        type: 'video',
        handle: 'Big Nyagz',
    },
    {
        name: 'Mixcloud',
        logoUrl: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1763656816/icons8-mixcloud-100_x9cjwn.png',
        link: 'https://www.mixcloud.com/Bignyagz/',
        color: '#345579',
        stats: [
            { value: 2, label: 'Followers', icon: Users },
            { value: 10, label: 'Plays', icon: Play }
        ],
        type: 'streaming',
        handle: 'Bignyagz'
    },
    {
        name: 'TikTok',
        logoUrl: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1763657294/TikTok-logo-CMYK-Tag_ddny1w.png',
        link: 'https://www.tiktok.com/@karagita',
        color: '#FE2C55',
        stats: [
            { value: 10, label: 'Followers', icon: Users }
        ],
        type: 'social',
        handle: '@karagita',
    },
    {
        name: 'Instagram',
        logoUrl: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1763590396/Instagram_Symbol_Alternative_16_bgnyld.png',
        link: 'https://www.instagram.com/bignyagz',
        color: '#E4405F',
        stats: [
            { value: 25, label: 'Followers', icon: Users }
        ],
        type: 'social',
        handle: '@bignyagz',
    },
    {
        name: 'X',
        logoUrl: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1763590344/X_idVRwaKp9b_4_vpw8j2.png',
        link: 'https://x.com/bignyagz',
        color: '#FFFFFF',
        stats: [
            { value: 3, label: 'Followers', icon: Users }
        ],
        type: 'social',
        handle: '@bignyagz',
    },
];

