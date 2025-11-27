import { SpotifyIcon, AppleMusicIcon } from '@/components/icons';
import { SoundcloudWave } from '@/components/icons';

export const STREAMING_STATS = [
  {
    Icon: SpotifyIcon,
    value: 125847,
    label: 'Monthly Listeners',
    gradient: 'linear-gradient(to top right, #1DB954, #1ED760)',
    iconColor: '#1DB954',
  },
  {
    Icon: AppleMusicIcon,
    value: 12400000,
    label: 'Total Streams',
    gradient: 'linear-gradient(to top right, #FA586A, #FB2A43)',
    iconColor: '#FA586A',
  },
  {
    Icon: SoundcloudWave,
    value: 53,
    label: 'Playlist Features',
    gradient: 'linear-gradient(to top right, #FF5500, #FF7700)',
    iconColor: '#FF5500',
  },
];

export const FEATURED_PLAYLISTS = [
  {
    name: 'Afrohouse Pulse',
    artwork: 'https://picsum.photos/seed/afrohouse/400/400',
    url: '#',
  },
  {
    name: 'Oontz',
    artwork: 'https://picsum.photos/seed/oontz/400/400',
    url: '#',
  },
  {
    name: 'New Music Friday Kenya',
    artwork: 'https://picsum.photos/seed/nmf/400/400',
    url: '#',
  },
  {
    name: 'Puma Go Wild',
    artwork: 'https://picsum.photos/seed/puma/400/400',
    url: '#',
  },
  {
    name: 'Electronic Rising',
    artwork: 'https://picsum.photos/seed/rising/400/400',
    url: '#',
  },
  {
    name: 'Kenyan Fire',
    artwork: 'https://picsum.photos/seed/kenyafire/400/400',
    url: '#',
  },
  {
    name: 'Dance Feeling',
    artwork: 'https://picsum.photos/seed/dance/400/400',
    url: '#',
  },
];
