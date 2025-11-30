
'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import Image from 'next/image';

interface StatsCardProps {
  iconUrl: string;
  title: string;
  children: React.ReactNode;
  className?: string;
}

export function StatsCard({ iconUrl, title, children, className }: StatsCardProps) {
  return (
    <Card className={cn("glass-card h-full flex flex-col", className)}>
      <CardHeader className="flex flex-row items-center gap-4 space-y-0 pb-2">
        <div className="w-10 h-10 flex items-center justify-center bg-black/30 rounded-lg p-1.5">
            <Image 
                src={iconUrl} 
                alt={`${title} logo`} 
                width={32} 
                height={32} 
                className="object-contain w-full h-full"
            />
        </div>
        <CardTitle className="text-xl font-bold text-gradient">{title}</CardTitle>
      </CardHeader>
      <CardContent className="flex-grow">
        {children}
      </CardContent>
    </Card>
  );
}
