
import { Instagram, Music, Twitter, Youtube, Facebook, Rss } from 'lucide-react';
import { AppleMusicIcon, SoundcloudIcon, SpotifyIcon, TikTokIcon, XIcon } from '@/components/icons';
import type { NavLink, Performance, Release, NotableEvent, SocialLink, Playlist, BrandPartner } from './types';
import { PlaceHolderImages } from './placeholder-images';

const findImage = (id: string) => PlaceHolderImages.find(img => img.id === id);

export const NAV_LINKS: NavLink[] = [
  { id: 'home', label: 'Home' },
  { id: 'biography', label: 'Biography' },
  { id: 'music', label: 'Music' },
  { id: 'performances', label: 'Performances' },
  { id: 'releases', label: 'Releases' },
  { id: 'streaming', label: 'Streams' },
  { id: 'events', label: 'Events' },
  { id: 'partners', label: 'Partners' },
  { id: 'contact', label: 'Contact' },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { name: 'Instagram', url: '#', Icon: Instagram },
  { name: 'TikTok', url: '#', Icon: TikTokIcon },
  { name: 'X', url: '#', Icon: XIcon },
  { name: 'SoundCloud', url: '#', Icon: SoundcloudIcon },
  { name: 'Spotify', url: '#', Icon: SpotifyIcon },
  { name: 'YouTube', url: '#', Icon: Youtube },
  { name: 'Facebook', url: '#', Icon: Facebook },
];

export const VENUES: string[] = [
  "Masshouse",
  "Kaleidoscope",
  "Beneath the Baobabs",
  "Kilifi New Year",
  "The Alchemist",
  "Gondwana KE",
  "Muze Club",
];

export const COLLABORATORS: string[] = [
    "Nes Mburu",
    "DJ Mura KE",
    "Zippie Nyumu",
    "Tina Ardor",
    "Afro-Soul",
    "Focalistic",
    "Musa Keys",
    "DBN Gogo",
    "Dlala Thukzin",
    "Oscar Mbo",
];


export const BIOGRAPHY = {
  paragraphs: [
    "Big Nyagz is a pioneering force in the Afro-Electronic House scene, hailing from the vibrant city of Nairobi, Kenya. With a unique sound that blends traditional African rhythms with cutting-edge electronic beats, he has carved out a distinct niche in the global music landscape. His journey began in the underground clubs of Nairobi, where he honed his skills and developed a deep connection with the energy of the dance floor.",
    "As a co-founder of Masshouse, Big Nyagz has been instrumental in shaping Nairobi's electronic music culture. He has created platforms for emerging artists and brought world-class electronic music to the heart of Kenya. His sets are known for their infectious energy, taking listeners on a journey through the rich and diverse sounds of the African continent, reimagined through a modern, electronic lens.",
    "His work extends beyond the DJ booth; he is a producer, event curator, and a cultural ambassador for Afro-Electronic House. Big Nyagz's music is a celebration of heritage and innovation, a sound that is both deeply rooted and forward-thinking. He continues to push boundaries, inspiring a new generation of artists and music lovers in Nairobi and beyond."
  ],
  pullQuote: "Euphoric peaks and intense rhythms woven into a captivating sonic tapestry.",
  artistImage: findImage('artist-photo') || { id: 'artist-photo', imageUrl: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1764271010/Big_Nyagz-41_copy_fziegs.jpg', imageHint: 'musician portrait', description: '' }
};

export const PERFORMANCES: Performance[] = [
  { event: 'Kilifi New Year', location: 'Kilifi, Kenya', year: 2024, type: 'Festival' },
  { event: 'Boiler Room Nairobi', location: 'Nairobi, Kenya', year: 2023, type: 'Collaboration' },
  { event: 'The Alchemist', location: 'Nairobi, Kenya', year: 2023, type: 'Club' },
  { event: 'Cape Town Electronic Music Festival', location: 'Cape Town, SA', year: 2023, type: 'Festival' },
  { event: 'Gondwana KE', location: 'Nairobi, Kenya', year: 2022, type: 'Club' },
  { event: 'Madorasindahouse', location: 'Mykonos, Greece', year: 2022, type: 'Collaboration' },
  { event: 'Afrika Burn', location: 'Tankwa Karoo, SA', year: 2022, type: 'Festival' },
  { event: 'Muze Club', location: 'Nairobi, Kenya', year: 2021, type: 'Club' },
  { event: 'Sun-El Musician Live', location: 'Nairobi, Kenya', year: 2021, type: 'Collaboration' },
  { event: 'Anjunadeep Explorations', location: 'Dhermi, Albania', year: 2020, type: 'Festival' },
];

const likizoArt = findImage('likizo-art');
export const RELEASES: Release[] = [
  { title: 'Likizo', artist: 'Big Nyagz & DJ Mura KE', date: 'Coming 2025', status: 'Upcoming', featured: true, imageUrl: likizoArt?.imageUrl, imageHint: likizoArt?.imageHint },
  { title: 'Nairobi Sunrise EP', artist: 'Big Nyagz', date: 'Dec 2023', status: 'Released' },
  { title: 'Jua', artist: 'Big Nyagz ft. Afro-Soul', date: 'June 2023', status: 'Released' },
  { title: 'Digital Nomad', artist: 'Big Nyagz', date: 'TBD', status: 'In Production' },
  { title: 'Masshouse Vol. 1', artist: 'Various Artists', date: 'Jan 2023', status: 'Released' },
];

export const PLAYLISTS: Playlist[] = [
    { name: 'Afrohouse Pulse', platform: 'Spotify', url: '#', coverArt: 'https://picsum.photos/seed/afrohouse/400/400' },
    { name: 'Oontz', platform: 'Spotify', url: '#', coverArt: 'https://picsum.photos/seed/oontz/400/400' },
    { name: 'New Music Friday', platform: 'Spotify', url: '#', coverArt: 'https://picsum.photos/seed/newmusic/400/400' },
];

const viringoImg = findImage('viringo-event');
const dlalaImg = findImage('dlala-thukzin-event');
const oscarImg = findImage('oscar-mbo-event');

export const NOTABLE_EVENTS: NotableEvent[] = [
  {
    id: 'viringo',
    title: 'Viringo',
    headliners: 'Focalistic, Musa Keys, DBN Gogo',
    description: 'Viringo was a landmark event that brought together the biggest names in Amapiano for an unforgettable night in Nairobi. As the Head of Events, I managed the end-to-end production, creating a seamless and electrifying experience for over 5,000 attendees.',
    image: { id: viringoImg?.id || '', url: viringoImg?.imageUrl || '', hint: viringoImg?.imageHint || '' }
  },
  {
    id: 'dlala-thukzin',
    title: 'Dlala Thukzin',
    headliners: 'Dlala Thukzin',
    description: 'This event featured the iconic Dlala Thukzin, delivering a masterclass in Gqom and Afro-Tech. Our team at Masshouse handled everything from artist booking to stage design, ensuring a world-class production that resonated with the raw energy of the music.',
    image: { id: dlalaImg?.id || '', url: dlalaImg?.imageUrl || '', hint: dlalaImg?.imageHint || '' }
  },
  {
    id: 'oscar-mbo',
    title: 'Oscar Mbo Live',
    headliners: 'Oscar Mbo',
    description: 'We brought the soulful sounds of Oscar Mbo to Nairobi for an intimate and immersive live experience. The event was a testament to our ability to create curated, high-quality music events that cater to discerning audiences.',
    image: { id: oscarImg?.id || '', url: oscarImg?.imageUrl || '', hint: oscarImg?.imageHint || '' }
  }
];

export const BRAND_PARTNERS: BrandPartner[] = [
  { name: 'Capital FM', logoUrl: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1763588378/capital-fm-kenya-seeklogo_sdttin.png', websiteUrl: '#' },
  { name: 'Red Bull', logoUrl: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1763587402/Red_Bull_idhciyiwM8_0_avklx4.png', websiteUrl: '#' },
  { name: 'East African Breweries Limited', logoUrl: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1763587402/East_African_Breweries_EABL_2022_Logo_m2kbx9.png', websiteUrl: '#' },
];

export const PRESS_ASSETS = {
  photos: [
    findImage('press-photo-1'),
    findImage('press-photo-2'),
    findImage('press-photo-3'),
  ].filter(Boolean) as any[],
  bio: {
    short: 'Big Nyagz is a pioneering Afro-Electronic House DJ and producer from Nairobi, Kenya, and co-founder of Masshouse.',
    long: BIOGRAPHY.paragraphs.join('\n\n')
  }
}
