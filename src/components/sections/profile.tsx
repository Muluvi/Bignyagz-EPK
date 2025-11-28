
'use client';

import { ScrollReveal } from '@/components/ui/scroll-reveal';
import { DJ_INFO, RELEASE_SPOTLIGHT, NOTABLE_PERFORMANCES } from '@/lib/profile';
import { Disc3, Calendar, Mic2 } from 'lucide-react';

export default function ProfileSection() {
  return (
    <section id="profile" className="py-16 sm:py-24 bg-background">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <h2 className="section-header-underline mb-12 text-center text-4xl font-bold text-white md:text-5xl">
            Profile &amp; Performances
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12">
          {/* Column 1: DJ Info & Release Spotlight */}
          <div className="lg:col-span-1 space-y-8">
            <ScrollReveal style={{ animationDelay: '100ms' }}>
              <div className="glass-card p-6 rounded-lg">
                <h3 className="text-2xl font-headline font-semibold text-white mb-4 flex items-center gap-2">
                  <Disc3 className="text-primary" />
                  DJ Info
                </h3>
                <ul className="space-y-3 text-foreground/80">
                  {DJ_INFO.map((item) => (
                    <li key={item.label} className="flex justify-between">
                      <span className="font-semibold text-foreground/60">{item.label}:</span>
                      <span className="text-right">{item.value}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>

            <ScrollReveal style={{ animationDelay: '200ms' }}>
              <div className="glass-card p-6 rounded-lg">
                <h3 className="text-2xl font-headline font-semibold text-white mb-6 flex items-center gap-2">
                  <Calendar className="text-primary" />
                  Release Spotlight
                </h3>
                <div className="relative space-y-6">
                  {/* Timeline line */}
                  <div className="absolute left-3 top-2 bottom-2 w-0.5 bg-border"></div>
                  
                  {RELEASE_SPOTLIGHT.map((release, index) => (
                    <div key={index} className="relative pl-8">
                      <div className="absolute left-0 top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary/30">
                        <div className="h-2 w-2 rounded-full bg-primary" />
                      </div>
                      <p className="font-semibold text-white">{release.title}</p>
                      <p className="text-sm text-muted-foreground">{release.releaseDate}</p>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Column 2: Notable Live Performances */}
          <div className="lg:col-span-2">
            <ScrollReveal style={{ animationDelay: '300ms' }}>
              <div className="glass-card p-6 rounded-lg h-full">
                <h3 className="text-2xl font-headline font-semibold text-white mb-4 flex items-center gap-2">
                  <Mic2 className="text-primary" />
                  Notable Live Performances
                </h3>
                <ul className="columns-1 md:columns-2 gap-x-8 space-y-3 text-foreground/80">
                  {NOTABLE_PERFORMANCES.map((perf, index) => (
                    <li key={index} className="break-inside-avoid">
                      <span className="text-primary mr-2">•</span>{perf}
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
