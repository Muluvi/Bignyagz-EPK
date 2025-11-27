'use client';
import { useState, useMemo } from 'react';
import { PERFORMANCES } from '@/lib/data';
import type { PerformanceType } from '@/lib/types';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollReveal } from '../scroll-reveal';
import { Globe, Mic, Music } from 'lucide-react';

const typeIcons: Record<PerformanceType, React.ElementType> = {
  Festival: Globe,
  Club: Music,
  Collaboration: Mic,
};

export default function PerformancesSection() {
  const [filterType, setFilterType] = useState<PerformanceType | 'All'>('All');
  const [filterYear, setFilterYear] = useState<number | 'All'>('All');

  const years = useMemo(() => ['All', ...Array.from(new Set(PERFORMANCES.map(p => p.year))).sort((a, b) => b - a)], []);
  const types: (PerformanceType | 'All')[] = ['All', 'Festival', 'Club', 'Collaboration'];

  const filteredPerformances = useMemo(() => {
    return PERFORMANCES.filter(p => 
      (filterType === 'All' || p.type === filterType) &&
      (filterYear === 'All' || p.year === filterYear)
    );
  }, [filterType, filterYear]);

  return (
    <section id="performances" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <ScrollReveal>
            <h2 className="font-headline text-4xl md:text-5xl uppercase text-center mb-12">Performance Highlights</h2>
        </ScrollReveal>

        <ScrollReveal delay={200} className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-12">
            <div>
                <Tabs value={filterType} onValueChange={(value) => setFilterType(value as PerformanceType | 'All')}>
                    <TabsList>
                        {types.map(type => (
                            <TabsTrigger key={type} value={type}>{type}</TabsTrigger>
                        ))}
                    </TabsList>
                </Tabs>
            </div>
             <div>
                <Tabs value={String(filterYear)} onValueChange={(value) => setFilterYear(value === 'All' ? 'All' : Number(value))}>
                    <TabsList>
                        {years.map(year => (
                            <TabsTrigger key={year} value={String(year)}>{year}</TabsTrigger>
                        ))}
                    </TabsList>
                </Tabs>
            </div>
        </ScrollReveal>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredPerformances.map((perf, index) => {
            const Icon = typeIcons[perf.type];
            return (
              <ScrollReveal key={index} delay={index * 50}>
                <Card className="h-full bg-card/50 hover:bg-card/80 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-lg hover:shadow-primary/10">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <CardTitle className="text-lg font-bold">{perf.event}</CardTitle>
                      <div className="p-2 bg-secondary rounded-full">
                        <Icon className="w-5 h-5 text-primary" />
                      </div>
                    </div>
                    <CardDescription className="pt-2">{perf.location} - {perf.year}</CardDescription>
                  </CardHeader>
                </Card>
              </ScrollReveal>
            )
          })}
        </div>
        {filteredPerformances.length === 0 && (
            <p className="text-center text-muted-foreground mt-8">No performances match the selected filters.</p>
        )}
      </div>
    </section>
  );
}
