'use client';
import { useState, useEffect, useMemo } from 'react';

export function useScrollSpy(
  selectors: string[],
  options?: IntersectionObserverInit
) {
  const [activeId, setActiveId] = useState<string | null>(null);

  const optionsWithDefaults = useMemo(
    () => ({
      rootMargin: '0% 0px -80% 0px',
      threshold: 0,
      ...options,
    }),
    [options]
  );

  useEffect(() => {
    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
            setActiveId(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, optionsWithDefaults);

    const elements = selectors
      .map((selector) => document.getElementById(selector))
      .filter((element): element is HTMLElement => element !== null);

    elements.forEach((element) => observer.observe(element));

    return () => {
      elements.forEach((element) => observer.unobserve(element));
    };
  }, [selectors, optionsWithDefaults]);

  return activeId;
}
