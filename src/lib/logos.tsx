
import type { FC, SVGProps } from 'react';

export type LogoData = {
  name: string;
  Icon: FC<SVGProps<SVGSVGElement>>;
  imageUrl?: string;
  color?: string;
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
  { 
    name: 'Gondwana', 
    Icon: (props) => <PlaceholderLogo {...props} text="Gondwana" />,
    imageUrl: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1764694437/20251202_185354_zl2dwy.png',
  },
  { 
    name: 'Beneath the Baobabs', 
    Icon: (props) => <PlaceholderLogo {...props} text="Beneath the Baobabs" />,
    imageUrl: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1764691924/20251202_185354_effpsj.jpg',
  },
  { 
    name: 'Kaleidoscope', 
    Icon: (props) => <PlaceholderLogo {...props} text="Kaleidoscope" />,
    imageUrl: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1764691924/AZrfz6jLpC2iuGp25ywjRA-AZrfz6jLbIti30dO6rp_NA_20251202_190533_0000_j9wd39.jpg',
  },
  {
    name: 'Aduma',
    Icon: (props) => <PlaceholderLogo {...props} text="Aduma" />,
    imageUrl: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1764694448/AZrf0Oc6NKvs-6NJdNuP4w-AZrf0Oc65QSzwwhbx8X32w_20251202_190653_0000_se5uev.png'
  },
  {
    name: 'Kenya Nights',
    Icon: (props) => <PlaceholderLogo {...props} text="Kenya Nights" />,
    imageUrl: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1764691924/qt_q_95_d8hz1e.webp'
  },
  {
    name: 'We Outside',
    Icon: (props) => <PlaceholderLogo {...props} text="We Outside" />,
    imageUrl: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1764694436/AZrfz6jLpC2iuGp25ywjRA-AZrfz6jLbIti30dO6rp_NA_20251202_190533_0000_fzlulm.png'
  },
  {
    name: 'Seven Islands',
    Icon: (props) => <PlaceholderLogo {...props} text="Seven Islands" />,
    imageUrl: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1764694436/AZrf0FIXetDLsljqpKV2_A-AZrf0FIYimiffeji4BeT9A_20251202_190615_0000_gxkm9b.png'
  },
  { 
    name: 'Mixmag', 
    Icon: (props) => <PlaceholderLogo {...props} text="Mixmag" />,
    imageUrl: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1764693241/kindpng_3917743_vwrjqa.png',
  },
  { 
    name: 'Komplex', 
    Icon: (props) => <PlaceholderLogo {...props} text="Komplex" />,
    imageUrl: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1764693264/Komplex_Logo_Website_ggcypi.png',
  },
  { 
    name: 'Capital FM', 
    Icon: (props) => <PlaceholderLogo {...props} text="Capital FM" />,
    imageUrl: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1763588378/capital-fm-kenya-seeklogo_sdttin.png',
    color: '#E32319'
  },
  { 
    name: 'Red Bull', 
    Icon: (props) => <PlaceholderLogo {...props} text="Red Bull" />,
    imageUrl: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1763587402/Red_Bull_idhciyiwM8_0_avklx4.png',
    color: '#E80A3E'
  },
  { 
    name: 'EABL', 
    Icon: (props) => <PlaceholderLogo {...props} text="EABL" />,
    imageUrl: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1763587402/East_African_Breweries_EABL_2022_Logo_m2kbx9.png',
    color: '#AF925E'
  },
  { 
    name: 'NTV', 
    Icon: (props) => <PlaceholderLogo {...props} text="NTV" />,
    imageUrl: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1763588323/NTV_Kenya_idIsitgckX_1_n5sful.png',
    color: '#00A859'
  },
  { 
    name: 'Homeboyz Radio', 
    Icon: (props) => <PlaceholderLogo {...props} text="Homeboyz" />,
    imageUrl: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1763588323/img_2_1763587997117_dnvptc.jpg',
    color: '#FBB03B'
  },
  { 
    name: 'Trace FM', 
    Icon: (props) => <PlaceholderLogo {...props} text="Trace FM" />,
    imageUrl: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1763588322/Trace_FM_yln6l1.png',
    color: '#F48221'
  },
  { 
    name: 'Trace TV', 
    Icon: (props) => <PlaceholderLogo {...props} text="Trace TV" />,
    imageUrl: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1763587402/Trace_Urban_logo_2010.svg_hszyin.png',
    color: '#FFCC00'
  },
  { 
    name: 'Coca-Cola', 
    Icon: (props) => <PlaceholderLogo {...props} text="Coca-Cola" />,
    imageUrl: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1763587402/Coca-Cola_Logo_1_mgnpjp.png',
    color: '#F40009'
  },
  { 
    name: 'Pernod Ricard', 
    Icon: (props) => <PlaceholderLogo {...props} text="Pernod Ricard" />,
    imageUrl: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1763587401/pernod-ricard-logo-png_seeklogo-107736_mzbpsp.png',
    color: '#003DA5'
  },
];
