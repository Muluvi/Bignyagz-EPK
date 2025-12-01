
import { SpotifyIcon, AppleMusicIcon, SoundcloudIcon } from "@/components/icons";

export type ReleaseLink = {
  platform: 'Spotify' | 'Apple Music' | 'SoundCloud' | 'YouTube' | 'Beatport' | 'Deezer';
  url: string;
};

export type Release = {
  id: string;
  title: string;
  artist?: string;
  releaseDate: string;
  artwork: string;
  status: 'Released' | 'Upcoming' | 'In Production';
  featured?: boolean;
  links?: ReleaseLink[];
  previewUrl?: string;
};

export const RELEASES: Release[] = [
  {
    id: 'rejea',
    title: 'Rejea',
    artist: 'with DJ Mura K.E & Coster Ojwang',
    releaseDate: 'Released: Q3 2024',
    artwork: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1764514719/maxresdefault_djeec4.jpg',
    status: 'Released',
    featured: true,
    links: [
      { platform: 'Spotify', url: 'https://open.spotify.com/album/4rs8VykAwag9z1bLgt62FQ?si=WlUnEUxQR5mtobGunYP_wA' }
    ],
    previewUrl: 'https://p.scdn.co/mp3-preview/a07353308697964b4c471439975a452136979841?cid=cfe923b2d6604394a034c72110471234'
  },
  {
    id: 'likizo-ep',
    title: 'Likizo EP',
    artist: 'with DJ Mura K.E',
    releaseDate: 'Released: Q3 2024',
    artwork: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1764514720/channels4_profile_xqbpoh.jpg',
    status: 'Released',
    featured: true,
    links: [
      { platform: 'Spotify', url: 'https://open.spotify.com/album/0Te1K78U1S5Ua1CFrjE2Fb?si=M6vNE26sTPWYos5aGMrlnQ' }
    ],
    previewUrl: 'https://p.scdn.co/mp3-preview/545041a98600129288102357353916d123b94924?cid=cfe923b2d6604394a034c72110471234'
  },
  {
    id: 'hakuna-kulala',
    title: 'Hakuna Kulala',
    artist: 'Big Nyagz feat. Nes Mburu',
    releaseDate: 'Released: Q4 2024',
    artwork: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1764529644/KxeCfeP8hss-HD_1_xwzg2n.jpg',
    status: 'Released',
    featured: false,
    links: [
      { platform: 'Spotify', url: 'https://open.spotify.com/album/1ibDZSKzrDsVA4dJn3tIzC?go=1' },
      { platform: 'Apple Music', url: 'https://music.apple.com/ke/album/1780802820?app=music&at=1l3vpUI&ct=LFV_54a97370439ba35facf550959922f783&itscg=30440&itsct=catchall_p1&lId=211630957&cId=Ar&sr=1&src=Linkfire&ls=1' }
    ]
  },
  {
    id: 'kilengeta',
    title: 'Kilengeta',
    artist: 'with OneDown & Zippie Nyumu',
    releaseDate: 'Released: Q3 2024',
    artwork: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1764530052/S9Gd2_Wcdnw-HD_myrfbk.jpg',
    status: 'Released',
    featured: false,
    links: [
      { platform: 'Spotify', url: 'https://open.spotify.com/album/738NvpBMOPaIAoCO73x6FD?go=1' },
      { platform: 'Apple Music', url: 'https://music.apple.com/ke/album/1849236049?app=music&at=1l3vpUI&ct=LFV_52fc311e9ab214880feb3b679733ddc0&itscg=30440&itsct=catchall_p4&lId=214384130&cId=Ar&sr=4&src=Linkfire&ls=1' }
    ]
  },
  {
    id: 'running',
    title: 'Running',
    artist: 'Big Nyagz',
    releaseDate: 'Released: Q4 2024',
    artwork: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1764276930/IG-6112_sc3wmx.jpg',
    status: 'Released',
    featured: false,
    links: [
      { platform: 'Spotify', url: 'https://open.spotify.com/album/7hZATpkCBI98x1bJnfUxWD?si=MOJdUIeZR6C8D3SldOH_iw' }
    ]
  },
  {
    id: 'kanaje',
    title: 'Kanaje',
    artist: 'feat. Kelvin K',
    releaseDate: 'Released: Q3 2024',
    artwork: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1764277009/DSC_5592-Enhanced-NR_nh4klv.jpg',
    status: 'Released',
    featured: false,
  },
  {
    id: 'falaa',
    title: 'Falaa',
    artist: 'with Big L.K, S.E (Shifuna) & Victor Ghambi',
    releaseDate: 'Released: Q2 2024',
    artwork: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1764277008/DSC00799_2_oqzlrh.jpg',
    status: 'Released',
    featured: false,
  },
  {
    id: 'lisusu',
    title: 'Lisusu',
    releaseDate: 'Released: Q1 2024',
    artwork: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1764276835/J7404312-Enhanced-NR_dzmgbs.jpg',
    status: 'Released',
    featured: false,
  },
  {
    id: 'say-my-name',
    title: 'SAY MY NAME',
    releaseDate: 'Released: Q4 2023',
    artwork: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1764276834/IMG_0880_ghkrlk.jpg',
    status: 'Released',
    featured: false,
  },
  {
    id: 'rusinga',
    title: 'Rusinga',
    releaseDate: 'Released: Q3 2023',
    artwork: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1764276842/IG-6203_ckkrcs.jpg',
    status: 'Released',
    featured: false,
  },
  {
    id: 'hakuna-matata',
    title: 'Hakuna Matata',
    releaseDate: 'Released: Q2 2023',
    artwork: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1764276841/IG-6193_cd1zih.jpg',
    status: 'Released',
    featured: false,
  },
];

export const STREAMING_PLATFORMS = [
    { name: 'Spotify', Icon: SpotifyIcon, url: 'https://tr.ee/bCrb4P--aY', className: 'bg-[#1DB954]/90 text-white hover:bg-[#1DB954]' },
    { name: 'Apple Music', Icon: AppleMusicIcon, url: 'https://tr.ee/bCrb4P--aY', className: 'bg-[#FA586A]/90 text-white hover:bg-[#FA586A]' },
    { name: 'SoundCloud', Icon: SoundcloudIcon, url: 'https://tr.ee/bCrb4P--aY', className: 'bg-[#FF5500]/90 text-white hover:bg-[#FF5500]' },
];
