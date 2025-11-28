
'use client';
import { useState, useEffect, useMemo } from 'react';

export function useScrollSpy(
  selectors: string[],
  options?: IntersectionObserverInit
) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const optionsWithDefaults = useMemo(
    () => ({
      rootMargin: '0% 0px -80% 0px',
      threshold: 0,
      ...options,
    }),
    [options]
  );

  useEffect(() => {
    if (!isMounted) return;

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

    // Check for active section on initial load
    const findInitialActive = () => {
        for (const element of elements) {
            const rect = element.getBoundingClientRect();
            if (rect.top >= 0 && rect.top < window.innerHeight * 0.2) {
                setActiveId(element.id);
                return;
            }
        }
        // If no section is in view, default to the first one if it's visible at all
        if (elements[0] && elements[0].getBoundingClientRect().top < window.innerHeight) {
          setActiveId(elements[0].id)
        }
    };

    findInitialActive();


    return () => {
      elements.forEach((element) => observer.unobserve(element));
    };
  }, [selectors, optionsWithDefaults, isMounted]);

  return activeId;
}
