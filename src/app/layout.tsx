
import type {Metadata} from 'next';
import { fontBody, fontHeadline } from '@/app/fonts';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Nyagz EPK | The Architect of Sound',
  description: 'The official Electronic Press Kit for Big Nyagz, an Afro-Electronic House pioneer from Nairobi.',
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
    userScalable: false,
    viewportFit: 'cover'
  },
  themeColor: '#111111',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'Nyagz EPK',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={cn(
          "antialiased",
          fontBody.variable,
          fontHeadline.variable
        )}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
