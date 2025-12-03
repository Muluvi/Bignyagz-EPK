
'use client';
import { ScrollReveal } from '../ui/scroll-reveal';
import { Waves } from 'lucide-react';

export default function StyleSoundSection() {
  return (
    <section id="style" className="w-full py-16 space-y-12 overflow-hidden">
      <div className="max-w-screen-xl mx-auto px-4">
        <ScrollReveal className="space-y-4 text-center">
            <h3 className="font-headline text-lg font-semibold text-primary flex items-center justify-center gap-3"><Waves className="w-5 h-5" />Style and Sound</h3>
            <p className="text-base text-foreground/70 leading-relaxed max-w-prose mx-auto">
                His distinctive blend of Afro-Electronic House is characterized by euphoric peaks and intense rhythms, seamlessly interwoven into a captivating sonic tapestry. His productions, which combine soulful vocals and intricate electronic layers, are a testament to his visionary spirit and commitment to pushing artistic boundaries, creating a visceral and unforgettable listening experience.
            </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
