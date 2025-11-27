
import type { LucideIcon } from 'lucide-react';

export interface NavLink {
  id: string;
  label: string;
}

export interface SocialLink {
  name: string;
  url: string;
  Icon: LucideIcon | React.ComponentType<{ className?: string }>;
}

export type PerformanceType = 'Festival' | 'Club' | 'Collaboration';

export interface Performance {
  event: string;
  location: string;
  year: number;
  type: PerformanceType;
}

export type ReleaseStatus = 'Released' | 'Upcoming' | 'In Production';

export interface Release {
  title: string;
  artist: string;
  date: string;
  status: ReleaseStatus;
  featured?: boolean;
  imageUrl?: string;
  imageHint?: string;
}

export interface Playlist {
  name: string;
  platform: string;
  url: string;
  coverArt: string;
}

export interface NotableEvent {
  id: string;
  title: string;
  headliners: string;
  description: string;
  image: {
    id: string;
    url: string;
    hint: string;
  };
}

export interface BrandPartner {
  name: string;
  logoUrl: string;
  websiteUrl: string;
}
