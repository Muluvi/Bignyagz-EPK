
'use client';

import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis } from 'recharts';

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { AUDIENCE_DATA, type AudienceData } from '@/lib/audience';

const chartConfig = {
  listeners: {
    label: 'Listeners',
    color: 'hsl(var(--primary))',
  },
} satisfies Parameters<typeof ChartContainer>[0]['config'];


export function AudienceChart() {
  return (
    <ChartContainer config={chartConfig} className="mx-auto w-full max-w-lg h-full">
      <RadarChart
        data={AUDIENCE_DATA}
        margin={{ top: 20, right: 20, bottom: 20, left: 20 }}
      >
        <ChartTooltip
            cursor={false}
            content={<ChartTooltipContent indicator="line" labelKey="country" />}
        />
        <PolarGrid />
        <PolarAngleAxis 
            dataKey="country" 
            tick={{ fill: 'hsl(var(--foreground))', fontSize: 14 }} 
        />
        <PolarRadiusAxis 
            angle={90} 
            domain={[0, 'dataMax + 5']} 
            tickFormatter={(value) => `${value}%`}
            axisLine={false}
            tick={false}
        />
        <Radar
          dataKey="listeners"
          fill="var(--color-listeners)"
          fillOpacity={0.4}
          stroke="var(--color-listeners)"
          strokeWidth={2}
        />
      </RadarChart>
    </ChartContainer>
  );
}
