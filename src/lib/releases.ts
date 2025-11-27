import { SpotifyIcon, AppleMusicIcon, SoundcloudIcon } from "@/components/icons";

export type Release = {
  id: string;
  title: string;
  artist?: string;
  releaseDate: string;
  artwork: string;
  status: 'Released' | 'Upcoming' | 'In Production';
  featured?: boolean;
};

export const RELEASES: Release[] = [
  {
    id: 'kanaje',
    title: 'Kanaje',
    artist: 'feat. Kelvin K',
    releaseDate: 'Released: Q3 2024',
    artwork: 'https://picsum.photos/seed/kanaje/1000/1000',
    status: 'Released',
    featured: true,
  },
  {
    id: 'falaa',
    title: 'Falaa',
    artist: 'with Big L.K, S.E (Shifuna) & Victor Ghambi',
    releaseDate: 'Released: Q2 2024',
    artwork: 'https://picsum.photos/seed/falaa/400/400',
    status: 'Released',
  },
  {
    id: 'lisusu',
    title: 'Lisusu',
    releaseDate: 'Released: Q1 2024',
    artwork: 'https://picsum.photos/seed/lisusu/300/300',
    status: 'Released',
  },
  {
    id: 'say-my-name',
    title: 'SAY MY NAME',
    releaseDate: 'Released: Q4 2023',
    artwork: 'https://picsum.photos/seed/saymyname/300/300',
    status: 'Released',
  },
  {
    id: 'rusinga',
    title: 'Rusinga',
    releaseDate: 'Released: Q3 2023',
    artwork: 'https://picsum.photos/seed/rusinga/300/300',
    status: 'Released',
  },
  {
    id: 'hakuna-matata',
    title: 'Hakuna Matata',
    releaseDate: 'Released: Q2 2023',
    artwork: 'https://picsum.photos/seed/hakunamatata/300/300',
    status: 'Released',
  },
];

export const STREAMING_PLATFORMS = [
    { name: 'Spotify', Icon: SpotifyIcon, url: 'https://tr.ee/bCrb4P--aY', className: 'bg-[#1DB954]/90 text-white hover:bg-[#1DB954]' },
    { name: 'Apple Music', Icon: AppleMusicIcon, url: 'https://tr.ee/bCrb4P--aY', className: 'bg-[#FA586A]/90 text-white hover:bg-[#FA586A]' },
    { name: 'SoundCloud', Icon: SoundcloudIcon, url: 'https://tr.ee/bCrb4P--aY', className: 'bg-[#FF5500]/90 text-white hover:bg-[#FF5500]' },
];
