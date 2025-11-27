'use client';

import Image from 'next/image';
import { PRESS_ASSETS } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Download, Mail } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { ScrollReveal } from '../scroll-reveal';

const DownloadButton = ({ children }: { children: React.ReactNode }) => {
    const { toast } = useToast();
    const handleClick = () => {
        toast({
            title: "Download Initiated",
            description: "Your download will start shortly (simulation).",
        });
    };
    return (
        <Button variant="outline" onClick={handleClick}>
            {children}
            <Download className="ml-2 h-4 w-4" />
        </Button>
    )
}

export default function PressSection() {
  return (
    <section id="press" className="py-20 md:py-32 bg-card/30">
        <div className="container mx-auto px-4">
            <ScrollReveal>
                <h2 className="font-headline text-4xl md:text-5xl uppercase text-center mb-12">
                    Media &amp; Press Kit
                </h2>
            </ScrollReveal>
        
            <div className="grid md:grid-cols-2 gap-8 md:gap-12">
                <ScrollReveal delay={200}>
                    <Card className="h-full">
                        <CardContent className="p-6 md:p-8">
                            <h3 className="text-2xl font-semibold mb-4 text-primary">Downloadable Assets</h3>
                            <p className="text-muted-foreground mb-6">Access high-resolution photos, biographies, and logos for promotional use.</p>
                            
                            <div className="space-y-4">
                               <DownloadButton>High-Res Photos</DownloadButton>
                               <DownloadButton>Biography (Short/Long)</DownloadButton>
                               <DownloadButton>Logo Pack</DownloadButton>
                            </div>

                            <div className="mt-8 grid grid-cols-2 gap-4">
                                {PRESS_ASSETS.photos.map((photo, index) => (
                                    <div key={index} className="relative aspect-[2/3] rounded-lg overflow-hidden">
                                        <Image
                                            src={photo.imageUrl}
                                            alt={photo.description}
                                            fill
                                            className="object-cover"
                                            data-ai-hint={photo.imageHint}
                                        />
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </ScrollReveal>

                <ScrollReveal delay={400}>
                    <Card className="h-full">
                        <CardContent className="p-6 md:p-8">
                            <h3 className="text-2xl font-semibold mb-4 text-accent">Contact for Bookings</h3>
                            <p className="text-muted-foreground mb-6">For all booking inquiries, interviews, and media requests, please get in touch.</p>
                            
                            <div className="flex items-center space-x-3 mb-6">
                                <Mail className="h-5 w-5 text-accent" />
                                <a href="mailto:bookings@bignyagz.com" className="text-lg hover:underline">
                                    bookings@bignyagz.com
                                </a>
                            </div>

                            <Button asChild size="lg" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
                                <a href="mailto:bookings@bignyagz.com">
                                    Send an Email
                                </a>
                            </Button>
                        </CardContent>
                    </Card>
                </ScrollReveal>
            </div>
        </div>
    </section>
  );
}
