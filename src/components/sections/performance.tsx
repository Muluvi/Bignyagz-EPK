'use client';
import { PERFORMANCE_HIGHLIGHTS } from '@/lib/performance';
import { Progress } from '@/components/ui/progress';
import { ScrollReveal } from '../ui/scroll-reveal';

function TrackPerformanceBar({ track }: { track: (typeof PERFORMANCE_HIGHLIGHTS)[0] }) {
    return (
        <div className="mb-6">
            <div className="flex justify-between items-end mb-2">
                <div className="truncate">
                    <p className="font-semibold text-white truncate">{track.title}</p>
                    {track.artists && <p className="text-sm text-muted-foreground truncate">{track.artists}</p>}
                </div>
                <p className="text-lg font-bold text-primary">{track.performanceIndex}%</p>
            </div>
            <Progress value={track.performanceIndex} className="h-2" />
        </div>
    );
}

export default function PerformanceSection() {
    return (
        <section id="performance" className="py-24 sm:py-32 bg-background/90">
            <div className="container mx-auto px-4">
                <ScrollReveal>
                    <h2 className="section-header-underline mb-20 text-center text-4xl font-bold text-white md:text-5xl">
                        Performance Highlights
                    </h2>
                </ScrollReveal>
                <div className="max-w-4xl mx-auto">
                    <ScrollReveal>
                        <p className="text-center text-muted-foreground mb-12">
                            A snapshot of the artist’s strongest performing tracks, based on a weighted index of streams, saves, and audience retention.
                        </p>
                    </ScrollReveal>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
                        {PERFORMANCE_HIGHLIGHTS.map((track, index) => (
                            <ScrollReveal key={track.title} style={{ animationDelay: `${index * 100}ms` }}>
                                <TrackPerformanceBar track={track} />
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
