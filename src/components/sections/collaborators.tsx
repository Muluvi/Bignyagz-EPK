
'use client';

import { ScrollReveal } from '../ui/scroll-reveal';
import { CollaboratorsMarquee } from '../ui/collaborators-marquee';
import { Handshake } from 'lucide-react';

export default function CollaboratorsSection() {
  return (
    <section id="collaborators" className="py-12 space-y-8">
      <ScrollReveal className="px-4">
        <h3 className="text-center font-headline text-xl font-semibold text-white mb-4 flex items-center justify-center gap-3"><Handshake className="w-6 h-6 text-primary" />COLLABORATIONS &amp; PARTNERS</h3>
      </ScrollReveal>
      <CollaboratorsMarquee />
    </section>
  );
}
