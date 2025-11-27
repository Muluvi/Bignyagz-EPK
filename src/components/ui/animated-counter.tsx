"use client";

import { useEffect, useRef, useState } from "react";

function useInView(
  options: IntersectionObserverInit
): [React.RefObject<HTMLDivElement>, boolean] {
  const ref = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsInView(true);
        observer.unobserve(entry.target);
      }
    }, options);

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [options]);

  return [ref, isInView];
}


interface AnimatedCounterProps extends React.HTMLAttributes<HTMLSpanElement> {
  to: number;
  from?: number;
  duration?: number;
}

export function AnimatedCounter({
  to,
  from = 0,
  duration = 2000,
  ...props
}: AnimatedCounterProps) {
  const [ref, isInView] = useInView({ threshold: 0.3, triggerOnce: true });
  const [count, setCount] = useState(from);

  useEffect(() => {
    if (!isInView) return;

    const startTime = Date.now();

    const animateCount = () => {
      const currentTime = Date.now();
      const elapsedTime = currentTime - startTime;
      const progress = Math.min(elapsedTime / duration, 1);

      const easedProgress = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      const currentCount = Math.floor(easedProgress * (to - from) + from);

      setCount(currentCount);

      if (progress < 1) {
        requestAnimationFrame(animateCount);
      }
    };

    requestAnimationFrame(animateCount);
  }, [to, from, duration, isInView]);

  return (
    <span ref={ref} {...props}>
      {count.toLocaleString()}
    </span>
  );
}
