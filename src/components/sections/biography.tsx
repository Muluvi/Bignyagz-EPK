
'use client';

import Image from 'next/image';
import { placeholderImages } from '@/lib/placeholder-images';
import { Blockquote } from '@/components/ui/blockquote';
import { ScrollReveal } from '../ui/scroll-reveal';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@/components/ui/dialog"
import { useState } from 'react';

export default function BiographySection() {
  const bioPortrait = placeholderImages.find(img => img.id === 'biography-portrait');
  const galleryImages = placeholderImages.filter(img => img.id.startsWith('bio-gallery-'));
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section 
      id="biography" 
      className="relative text-foreground overflow-hidden py-24 sm:py-32"
    >
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm"></div>

      <div className="container mx-auto px-4 relative z-10">
        <ScrollReveal>
          <h2 className="section-header-underline text-4xl md:text-5xl font-headline text-center font-bold text-white mb-12 md:mb-20">
            The Architect of Sound
          </h2>
        </ScrollReveal>
        
        <ScrollReveal style={{ animationDelay: '200ms' }}>
            <Tabs defaultValue="bio" className="w-full glass-card rounded-xl p-2 md:p-4">
                <TabsList className="grid w-full grid-cols-3 bg-white/5">
                    <TabsTrigger value="bio">Biography</TabsTrigger>
                    <TabsTrigger value="vision">Vision</TabsTrigger>
                    <TabsTrigger value="gallery">Gallery</TabsTrigger>
                </TabsList>
                <TabsContent value="bio" className="mt-4 p-4 md:p-6">
                    <div className="grid md:grid-cols-5 gap-8 items-center">
                        {bioPortrait && (
                             <div className="md:col-span-2 relative aspect-square w-full rounded-lg overflow-hidden artwork-breathing-glow">
                                <Image 
                                    src={bioPortrait.imageUrl} 
                                    alt={bioPortrait.description}
                                    fill
                                    className="object-cover"
                                    sizes="(max-width: 768px) 100vw, 40vw"
                                />
                            </div>
                        )}
                        <div className="md:col-span-3 space-y-6 text-base md:text-lg text-foreground/80" style={{ lineHeight: 1.8 }}>
                            <h3 className="text-2xl md:text-3xl font-headline text-white">Pioneering a Movement</h3>
                            <p>
                              From the heart of Nairobi's vibrant music scene, Big Nyagz is pioneering a unique Afro-Electronic House sound that bridges continents. With a fast-growing digital footprint, he commands a loyal following, backed by significant streaming numbers and prominent playlist placements.
                            </p>
                            <p>
                              As a producer, his signature style is a complex blend of deep, soulful house and the raw energy of African percussion. As a DJ, his sets are legendary—a pilgrimage into sound that commands dance floors from intimate gatherings to festival main stages.
                            </p>
                        </div>
                    </div>
                </TabsContent>
                <TabsContent value="vision" className="mt-4 p-4 md:p-6 space-y-8">
                     <Blockquote className="my-8 glass-card p-6 rounded-lg border-l-4 border-accent bg-background/20">
                        <p className="text-xl md:text-2xl font-headline italic text-primary">
                            "Euphoric peaks and intense rhythms woven into a captivating sonic tapestry."
                        </p>
                    </Blockquote>
                    <div className="p-6 rounded-lg bg-background/20">
                        <h3 className="text-2xl md:text-3xl font-headline text-white mb-4">Curator and Visionary</h3>
                        <div className="space-y-6 text-base md:text-lg text-foreground/80" style={{ lineHeight: 1.8 }}>
                            <p>
                                Beyond his personal artistry, Big Nyagz is a central figure in East Africa's electronic music community. As the Head of Events for the influential Masshouse collective, he has been instrumental in curating experiences that have put Nairobi on the global dance map.
                            </p>
                        </div>
                    </div>
                </TabsContent>
                <TabsContent value="gallery" className="mt-4 p-4 md:p-6">
                    <Dialog>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {galleryImages.map((image, index) => (
                                <DialogTrigger asChild key={index}>
                                    <div 
                                        className="relative aspect-square w-full rounded-lg overflow-hidden cursor-pointer group"
                                        onClick={() => setSelectedImage(image.imageUrl as string)}
                                    >
                                        <Image
                                            src={image.imageUrl}
                                            alt={image.description}
                                            fill
                                            className="object-cover transition-transform duration-300 group-hover:scale-110"
                                            sizes="(max-width: 768px) 50vw, 25vw"
                                        />
                                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity" />
                                    </div>
                                </DialogTrigger>
                            ))}
                        </div>
                         {selectedImage && (
                            <DialogContent className="max-w-4xl w-full p-0 bg-transparent border-0">
                                <div className="relative aspect-video w-full">
                                    <Image src={selectedImage} alt="Enlarged gallery view" fill className="object-contain" />
                                </div>
                            </DialogContent>
                        )}
                    </Dialog>
                </TabsContent>
            </Tabs>
        </ScrollReveal>
      </div>
    </section>
  );
}
