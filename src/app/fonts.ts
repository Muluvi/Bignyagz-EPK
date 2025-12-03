
import { Inter, Space_Grotesk } from 'next/font/google';

export const fontBody = Inter({
  subsets: ['latin'],
  variable: '--font-body',
});

export const fontHeadline = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-headline',
  weight: ['400', '500', '600', '700'],
});
