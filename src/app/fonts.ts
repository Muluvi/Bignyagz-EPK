
import { Inter, Syne } from 'next/font/google';

export const fontBody = Inter({
  subsets: ['latin'],
  variable: '--font-body',
});

export const fontHeadline = Syne({
  subsets: ['latin'],
  variable: '--font-headline',
  weight: ['400', '500', '600', '700', '800'],
});
