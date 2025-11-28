'use client';

import Image from 'next/image';
import { placeholderImages } from '@/lib/placeholder-images';
import { Blockquote } from '@/components/ui/blockquote';
import { ScrollReveal } from '../ui/scroll-reveal';
import { cn } from '@/lib/utils';

export default function BiographySection() {
  const bioPortrait = placeholderImages.find(img => img.id === 'biography-portrait');
  const galleryImages = placeholderImages.filter(img => img.id.startsWith('bio-gallery-'));

  return (
    <section 
      id="biography" 
      className="relative bg-background text-foreground overflow-hidden py-24 sm:py-32"
    >
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <h2 className="section-header-underline text-4xl md:text-5xl font-headline text-center font-bold text-white mb-20">
            Biography
          </h2>
        </ScrollReveal>
        
        <div className="grid lg:grid-cols-5 gap-12 items-start">
            {/* Main Content */}
            <div className="lg:col-span-3">
                <ScrollReveal>
                    <div className="space-y-6 text-lg text-foreground/80 max-w-prose" style={{ lineHeight: 1.9, letterSpacing: '0.02em' }}>
                        <p>
                          From the heart of Nairobi's vibrant music scene, Big Nyagz is pioneering a unique Afro-Electronic House sound that bridges continents. With a fast-growing digital footprint, he commands a loyal following, backed by significant streaming numbers and prominent playlist placements.
                        </p>
                        <p>
                          As a producer, his signature style is a complex blend of deep, soulful house and the raw energy of African percussion. As a DJ, his sets are legendary—a pilgrimage into sound that commands dance floors from intimate gatherings to festival main stages. Recent releases like "Kanaje," featuring Kelvin K, showcase his evolving and captivating sonic direction.
                        </p>
                    </div>
                </ScrollReveal>
                
                <ScrollReveal>
                    <Blockquote className="my-12">
                        <p className="text-2xl md:text-3xl font-headline italic text-primary">
                            "Euphoric peaks and intense rhythms woven into a captivating sonic tapestry."
                        </p>
                    </Blockquote>
                </ScrollReveal>
              
                <ScrollReveal>
                    <div className="space-y-6 text-lg text-foreground/80 max-w-prose" style={{ lineHeight: 1.9, letterSpacing: '0.02em' }}>
                        <h3 className="text-2xl font-headline text-white mb-4">Curator and Visionary</h3>
                        <p>
                            Beyond his personal artistry, Big Nyagz is a central figure in East Africa's electronic music community. As the Head of Events for the influential Masshouse collective, he has been instrumental in curating experiences that have put Nairobi on the global dance map, bringing international icons like Themba and Oscar Mbo to the city while championing local talent.
                        </p>
                    </div>
              </ScrollReveal>
            </div>

            {/* Visuals Column */}
            <div className="lg:col-span-2 space-y-8 lg:sticky lg:top-24">
                {bioPortrait && (
                    <ScrollReveal>
                        <div className="relative aspect-[4/5] w-full rounded-lg overflow-hidden artwork-breathing-glow">
                            <Image 
                                src={bioPortrait.imageUrl} 
                                alt={bioPortrait.description}
                                fill
                                className="object-cover"
                                sizes="(max-width: 1024px) 100vw, 40vw"
                            />
                        </div>
                    </ScrollReveal>
                )}

                <ScrollReveal>
                    <div className="grid grid-cols-2 gap-4">
                        {galleryImages.map((image, index) => (
                            <div 
                                key={image.id}
                                className="relative aspect-square w-full rounded-lg overflow-hidden group"
                            >
                                <Image 
                                    src={image.imageUrl} 
                                    alt={image.description}
                                    fill
                                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                                    sizes="(max-width: 768px) 50vw, 20vw"
                                />
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors"></div>
                            </div>
                        ))}
                    </div>
                </ScrollReveal>
            </div>
        </div>
      </div>
    </section>
  );
}
