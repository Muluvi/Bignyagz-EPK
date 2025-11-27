
'use client';

import { AudienceChart } from '@/components/ui/audience-chart';

export function AudienceSection() {
  return (
    <section id="audience" className="py-24 sm:py-32 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="section-header-underline mb-20 text-center text-4xl font-bold text-white md:text-5xl">
          Global Audience
        </h2>
        <div className="mx-auto max-w-4xl">
            <p className="text-center text-muted-foreground mb-12">
                Audience concentration by country, based on streaming and social media data.
            </p>
            <div className="h-[400px] md:h-[500px]">
                <AudienceChart />
            </div>
        </div>
      </div>
    </section>
  );
}
