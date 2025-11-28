'use client';

import { placeholderImages } from '@/lib/placeholder-images';
import { Blockquote } from '@/components/ui/blockquote';
import { ScrollReveal } from '../ui/scroll-reveal';

function ParallaxImage() {
  const image = placeholderImages.find(img => img.id === 'biography-portrait');
  if (!image) return null;

  return (
    <div
      className="absolute inset-0 parallax-bg"
      style={{ backgroundImage: `url(${image.imageUrl})` }}
    />
  );
}

export default function BiographySection() {
  return (
    <section 
      id="biography" 
      className="relative bg-background text-foreground overflow-hidden"
    >
      <div className="grid md:grid-cols-2 min-h-screen">
        <div className="relative h-[50vh] md:h-auto">
          <ParallaxImage />
        </div>
        <div className="relative flex items-center py-20 md:py-32">
          <div 
            className="absolute inset-0 md:-left-1/2 bg-background/80 backdrop-blur-lg"
            style={{
                background: 'radial-gradient(circle at left center, hsl(var(--background) / 0.8) 50%, transparent 100%)'
            }}
           />
          <div className="relative container mx-auto px-4 md:px-12">
            <div className="glass-card p-8 md:p-12 rounded-xl">
              <ScrollReveal>
                <h2 className="section-header-underline text-4xl md:text-5xl font-headline font-bold text-white mb-8">
                  Biography
                </h2>
              </ScrollReveal>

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
          </div>
        </div>
      </div>
    </section>
  );
}
