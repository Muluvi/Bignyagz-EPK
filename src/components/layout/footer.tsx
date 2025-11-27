'use client';

import { useState, useEffect } from 'react';
import { SOCIAL_LINKS, BRAND_PARTNERS } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Mail, MapPin } from 'lucide-react';
import Image from 'next/image';

export default function Footer() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <footer id="contact" className="bg-black/50 border-t-2 border-primary/20 relative py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 animated-gradient opacity-10" />
        <div className="container mx-auto px-4 relative z-10">
            <div className="text-center mb-16">
                 <h2 className="font-headline text-4xl md:text-5xl uppercase mb-4 animated-gradient-text">
                    Get In Touch
                </h2>
                <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                    For bookings, press inquiries, or collaborations, please reach out.
                </p>
            </div>

            <div className="max-w-4xl mx-auto bg-card/50 backdrop-blur-lg rounded-xl p-8 md:p-12 shadow-2xl animated-gradient-border">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                    <div className="flex flex-col items-center md:items-start text-center md:text-left">
                        <h3 className="font-headline text-3xl text-primary">BIG NYAGZ</h3>
                        <div className="flex items-center gap-2 mt-2 text-muted-foreground">
                            <MapPin className="h-5 w-5"/>
                            <span>Nairobi, Kenya</span>
                        </div>
                        <div className="mt-4">
                            <p className="text-muted-foreground">Represented by</p>
                            <p className="font-semibold text-lg">Masshouse</p>
                        </div>
                    </div>
                     <div className="flex flex-col items-center md:items-end gap-4">
                        <Button asChild size="lg" className="w-full md:w-auto bg-accent hover:bg-accent/90 text-accent-foreground animate-pulse-glow">
                             <a href="mailto:bookings@bignyagz.com">
                                <Mail className="mr-2 h-5 w-5" />
                                Book Big Nyagz
                            </a>
                        </Button>
                        <p className="text-sm text-muted-foreground">or email</p>
                         <a href="mailto:bookings@bignyagz.com" className="text-accent text-lg hover:underline">
                            bookings@bignyagz.com
                        </a>
                    </div>
                </div>
                <Separator className="my-8 bg-border/50" />
                <div className="flex justify-center flex-wrap gap-4">
                    {SOCIAL_LINKS.map(({ name, url, Icon }) => (
                        <a
                        key={name}
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={name}
                        className="p-3 rounded-full bg-secondary/80 text-foreground backdrop-blur-sm transition-all duration-300 transform hover:scale-110 hover:-translate-y-1 hover:shadow-lg hover:bg-primary hover:text-primary-foreground"
                        >
                        <Icon className="h-7 w-7" />
                        </a>
                    ))}
                </div>
            </div>

            <div className="mt-20">
                <h4 className="text-center text-muted-foreground font-semibold uppercase tracking-widest mb-8">Partners</h4>
                 <div className="flex justify-center items-center flex-wrap gap-8 md:gap-12">
                    {BRAND_PARTNERS.map((partner) => (
                    <a
                        key={partner.name}
                        href={partner.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="relative h-10 w-28 md:h-12 md:w-32 grayscale hover:grayscale-0 transition-all duration-300 hover:scale-110"
                        aria-label={partner.name}
                    >
                        <Image
                        src={partner.logoUrl}
                        alt={`${partner.name} logo`}
                        fill
                        className="object-contain"
                        />
                    </a>
                    ))}
                </div>
            </div>

            <div className="text-center text-muted-foreground text-sm mt-16">
            {isClient ? <>© {new Date().getFullYear()} Big Nyagz. All Rights Reserved.</> : '© Big Nyagz. All Rights Reserved.'}
            <p>Built with 🔥 in Nairobi</p>
            </div>
        </div>
    </footer>
  );
}