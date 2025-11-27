'use client';
import { PERFORMANCE_HIGHLIGHTS } from '@/lib/performance';
import { Progress } from '@/components/ui/progress';
import { ScrollReveal } from '../ui/scroll-reveal';

function TrackPerformanceCard({ track }: { track: (typeof PERFORMANCE_HIGHLIGHTS)[0] }) {
    return (
        <div className="glass-card p-6 rounded-lg">
            <div className="flex justify-between items-start mb-2">
                <div className="truncate pr-4">
                    <p className="font-semibold text-white truncate text-lg">{track.title}</p>
                    {track.artists && <p className="text-sm text-muted-foreground truncate">{track.artists}</p>}
                </div>
                <p className="text-2xl font-bold text-primary flex-shrink-0">{track.performanceIndex}%</p>
            </div>
            <Progress value={track.performanceIndex} className="h-2 mt-4" />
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
                <div className="max-w-6xl mx-auto">
                    <ScrollReveal>
                        <p className="text-center text-muted-foreground mb-12">
                            A snapshot of the artist’s strongest performing tracks, based on a weighted index of streams, saves, and audience retention.
                        </p>
                    </ScrollReveal>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {PERFORMANCE_HIGHLIGHTS.map((track, index) => (
                            <ScrollReveal key={track.title} style={{ animationDelay: `${index * 100}ms` }}>
                                <TrackPerformanceCard track={track} />
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
