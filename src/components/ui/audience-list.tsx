
'use client';

import Image from 'next/image';
import { AUDIENCE_DATA } from '@/lib/audience';
import { Progress } from '@/components/ui/progress';
import { AnimatedCounter } from '@/components/ui/animated-counter';

export function AudienceList() {
  return (
    <div className="space-y-4">
      {AUDIENCE_DATA.map((item, index) => (
        <div key={item.country} className="space-y-2">
          <div className="flex items-center gap-3">
            <Image
              src={`https://flagcdn.com/w40/${item.countryCode}.png`}
              alt={`${item.country} flag`}
              width={24}
              height={18}
              className="rounded-sm"
            />
            <span className="font-medium text-sm text-foreground/80 flex-1">{item.country}</span>
            <span className="font-bold text-primary text-sm tabular-nums">
              <AnimatedCounter from={0} to={item.listeners} duration={1500 + index * 100} format="default" />%
            </span>
          </div>
          <Progress value={item.listeners} className="h-2" />
        </div>
      ))}
    </div>
  );
}
