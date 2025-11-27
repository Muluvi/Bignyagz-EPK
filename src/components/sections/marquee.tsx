import { Marquee } from "@/components/ui/marquee";
import { SOCIAL_LINKS, VENUES, COLLABORATORS } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Music } from "lucide-react";

export default function MarqueeSection() {
  const socialMarquee = (
    <div className="flex items-center gap-8">
      {SOCIAL_LINKS.map(({ name, Icon }) => (
        <div key={name} className="flex items-center gap-4 text-2xl">
          <Icon className="h-6 w-6 text-primary" />
          <span className="font-semibold">@{name.toLowerCase()}</span>
        </div>
      ))}
    </div>
  );

  const venueMarquee = (
    <div className="flex items-center gap-8">
      {VENUES.map((venue) => (
        <div key={venue} className="px-6 py-3 bg-card/50 border border-border/50 rounded-lg shadow-sm hover:bg-card/80 hover:shadow-primary/10 hover:scale-105 transition-all">
          <p className="text-lg font-bold">{venue}</p>
        </div>
      ))}
    </div>
  );

  const collaboratorMarquee = (
    <div className="flex items-center gap-12">
        {COLLABORATORS.map((artist, index) => (
            <div key={artist} className="flex items-center gap-4">
                <p className="text-2xl font-headline animated-gradient-text cursor-pointer hover:scale-105 transition-transform">{artist}</p>
                {index < COLLABORATORS.length - 1 && <Music className="h-5 w-5 text-accent" />}
            </div>
        ))}
    </div>
  )

  return (
    <section id="marquee" className="py-20 md:py-32 bg-background relative overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-background to-transparent z-10" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background to-transparent z-10" />
      <div className="flex flex-col gap-8">
        <Marquee>
            {socialMarquee}
        </Marquee>
        <Marquee reverse pauseOnHover duration="30s">
            {venueMarquee}
        </Marquee>
        <Marquee pauseOnHover duration="40s">
            {collaboratorMarquee}
        </Marquee>
      </div>
    </section>
  );
}
