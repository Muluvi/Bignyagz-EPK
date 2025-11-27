
import type { LucideIcon } from 'lucide-react';

export interface SocialLink {
  name: string;
  url: string;
  Icon: LucideIcon | React.ComponentType<{ className?: string }>;
  color?: string;
}
