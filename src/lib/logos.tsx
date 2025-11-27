import type { FC, SVGProps } from 'react';

export type LogoData = {
  name: string;
  Icon: FC<SVGProps<SVGSVGElement>>;
  imageUrl?: string;
};

// Placeholder components for logos.
// Replace these with actual SVG imports for your real logos.
const PlaceholderLogo: FC<SVGProps<SVGSVGElement> & { text: string }> = ({ text, ...props }) => (
  <svg {...props} viewBox="0 0 140 40" xmlns="http://www.w3.org/2000/svg">
    <rect width="140" height="40" rx="4" fill="currentColor" fillOpacity="0.1" />
    <text x="50%" y="50%" dominantBaseline="middle" textAnchor="middle" fill="currentColor" fontSize="12" fontWeight="bold">
      {text}
    </text>
  </svg>
);

export const LOGO_DATA: LogoData[] = [
  { 
    name: 'Masshouse', 
    Icon: (props) => <PlaceholderLogo {...props} text="Masshouse" />,
    imageUrl: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1764281124/14d12c_85615abeb9ab4307ac5ddde2718228c4_mv2_2_rvyylr.png'
  },
  { name: 'Kaleidoscope', Icon: (props) => <PlaceholderLogo {...props} text="Kaleidoscope" /> },
  { name: 'Beneath the Baobabs', Icon: (props) => <PlaceholderLogo {...props} text="Baobabs" /> },
  { name: 'Seven Islands', Icon: (props) => <PlaceholderLogo {...props} text="Seven Islands" /> },
  { name: 'Gondwana KE', Icon: (props) => <PlaceholderLogo {...props} text="Gondwana KE" /> },
  { name: 'ADUMA', Icon: (props) => <PlaceholderLogo {...props} text="ADUMA" /> },
  { name: 'Mixmag', Icon: (props) => <PlaceholderLogo {...props} text="Mixmag" /> },
  { name: 'Capital FM', Icon: (props) => <PlaceholderLogo {...props} text="Capital FM" /> },
  { name: 'Red Bull', Icon: (props) => <PlaceholderLogo {...props} text="Red Bull" /> },
  { name: 'EABL', Icon: (props) => <PlaceholderLogo {...props} text="EABL" /> },
];
