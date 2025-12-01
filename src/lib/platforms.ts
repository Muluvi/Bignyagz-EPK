
export type PlatformStat = {
    value: number | string;
    label: string;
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
            { value: 3573, label: 'Monthly Listeners' },
            { value: 333, label: 'Followers' },
            { value: '12%', label: 'Popularity' },
            { value: 29, label: 'Playlists' },
            { value: '306K', label: 'Playlist Reach' },
        ],
        type: 'streaming',
    },
    {
        name: 'Shazam',
        logoUrl: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1764356010/shazam-seeklogo_xc7ahw.png',
        color: '#0088FF',
        stats: [
            { value: 3400, label: 'Total Shazams' },
            { value: 2095, label: 'Top Track: Rejea' },
        ],
        type: 'streaming',
    },
    {
        name: 'Apple Music',
        logoUrl: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1764345023/Apple_Music_Symbol_5_s2idxq.png',
        link: 'https://music.apple.com/gb/artist/big-nyagz/1780787563',
        color: '#FA243C',
        stats: [
            { value: 2, label: 'Charts' },
            { value: 2, label: 'Countries' },
            { value: 5, label: 'iTunes Charts' },
            { value: 2, label: 'Playlists' },
        ],
        type: 'streaming',
    },
    {
        name: 'TikTok',
        logoUrl: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1763657294/TikTok-logo-CMYK-Tag_ddny1w.png',
        link: 'https://www.tiktok.com/@karagita',
        color: '#FE2C55',
        stats: [
            { value: '100K+', label: 'Views' },
            { value: '5000+', label: 'Likes' },
            { value: '50+', label: 'Videos' },
            { value: '100K+', label: 'Creator Reach' },
        ],
        type: 'social',
        handle: '@karagita',
    },
    {
        name: 'SoundCloud',
        logoUrl: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1763657618/6862469207e5d6b29127bc31_791ac3ab0dddebdbe93c67a87e9cdd28_cloudmark-white-transparent_fs4zcw.png',
        link: 'https://m.soundcloud.com/nick-wandere',
        color: '#FF5500',
        stats: [
            { value: 104, label: 'Streams' },
            { value: 12, label: 'Favorites' },
            { value: '12.5%', label: 'Engagement' },
        ],
        type: 'streaming',
    },
    {
        name: 'Mixcloud',
        logoUrl: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1763656816/icons8-mixcloud-100_x9cjwn.png',
        link: 'https://www.mixcloud.com/Bignyagz/',
        color: '#FF6600',
        stats: [
            { value: 'DJ Mixes Available', label: '' },
            { value: 'Live Sets & Recordings', label: '' },
        ],
        type: 'streaming',
    },
    {
        name: 'Radio Plays',
        logoUrl: '', // Will use SVG component
        color: '#FFB84D',
        stats: [
            { value: '25+', label: 'Total Plays' },
            { value: '10+', label: 'Radio Stations' },
        ],
        type: 'radio',
    },
    {
        name: 'YouTube',
        logoUrl: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1764351541/YouTube_Symbol_10_ijxyo2.png',
        link: 'https://youtube.com/channel/UCGp95EEAnZDtuOPEVmq1LLg',
        color: '#FF0000',
        stats: [
            { value: 'Video Content', label: '' },
            { value: 'Performances & Mixes', label: '' },
        ],
        type: 'video',
        handle: 'Big Nyagz',
    },
    {
        name: 'Instagram',
        logoUrl: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1763590396/Instagram_Symbol_Alternative_16_bgnyld.png',
        link: 'https://www.instagram.com/bignyagz',
        color: '#E4405F',
        stats: [],
        type: 'social',
        handle: '@bignyagz',
    },
    {
        name: 'X',
        logoUrl: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1763590344/X_idVRwaKp9b_4_vpw8j2.png',
        link: 'https://x.com/bignyagz',
        color: '#FFFFFF',
        stats: [],
        type: 'social',
        handle: '@bignyagz',
    },
];
