
'use client';

import { useEffect, useRef } from 'react';

interface AnimatedCounterProps {
  from: number;
  to: number;
  duration?: number;
  delay?: number;
  format?: 'default' | 'short';
}

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

const formatNumber = (num: number, format: 'default' | 'short'): string => {
    if (format === 'short') {
        if (num >= 1e6) {
          return (num / 1e6).toFixed(1) + 'M';
        }
        if (num >= 1e3) {
          return (num / 1e3).toFixed(1) + 'K';
        }
    }
    return Math.round(num).toLocaleString();
};

export function AnimatedCounter({ from, to, duration = 1500, delay = 0, format = 'short' }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          let startTime: number | null = null;
          const animate = (timestamp: number) => {
            if (!startTime) startTime = timestamp;
            const progress = timestamp - startTime;
            
            if (progress < delay) {
              requestAnimationFrame(animate);
              return;
            }

            const elapsed = progress - delay;
            const relativeProgress = Math.min(elapsed / duration, 1);
            const easedProgress = easeOutCubic(relativeProgress);
            const currentValue = from + (to - from) * easedProgress;

            node.textContent = formatNumber(currentValue, format);

            if (elapsed < duration) {
              requestAnimationFrame(animate);
            } else {
              node.textContent = formatNumber(to, format);
            }
          };

          requestAnimationFrame(animate);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, [from, to, duration, delay, format]);

  return <span ref={ref}>{formatNumber(from, format)}</span>;
}
