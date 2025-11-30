
'use client';

import React, { useRef, useState, useMemo } from 'react';
import { cn } from '@/lib/utils';
import { Slot } from '@radix-ui/react-slot';

interface TiltCardProps extends React.HTMLAttributes<HTMLDivElement> {
  asChild?: boolean;
  as?: React.ElementType;
  maxRotation?: number;
  maxTranslate?: number;
  perspective?: number;
}

export function TiltCard({
  className,
  children,
  asChild = false,
  as: Tag = 'div',
  maxRotation = 5,
  maxTranslate = 3,
  perspective = 1000,
  ...props
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState({});

  const Comp = asChild ? Slot : Tag;

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const node = ref.current;
    if (!node) return;

    const { left, top, width, height } = node.getBoundingClientRect();
    const x = e.clientX - left;
    const y = e.clientY - top;

    const xPercent = x / width;
    const yPercent = y / height;

    const rotateX = maxRotation * (0.5 - yPercent);
    const rotateY = maxRotation * (xPercent - 0.5);

    const translateX = maxTranslate * (xPercent - 0.5);
    const translateY = maxTranslate * (yPercent - 0.5);
    
    setStyle({
      transform: `perspective(${perspective}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateX(${translateX}px) translateY(${translateY}px) scale(1.05)`,
      '--glare-x': `${xPercent * 100}%`,
      '--glare-y': `${yPercent * 100}%`,
    });
  };

  const onMouseLeave = () => {
    setStyle({
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateX(0px) translateY(0px) scale(1)',
    });
  };

  const glareStyle: React.CSSProperties = useMemo(() => ({
    position: 'absolute',
    inset: '0',
    overflow: 'hidden',
    borderRadius: 'inherit',
    pointerEvents: 'none',
    maskImage: 'radial-gradient(transparent, black)',
  }), []);

  const glareEffectStyle: React.CSSProperties = useMemo(() => ({
    position: 'absolute',
    inset: '0',
    width: '100%',
    height: '100%',
    background: 'radial-gradient(circle at var(--glare-x) var(--glare-y), rgba(255, 255, 255, 0.1), transparent 40%)',
    opacity: 0,
    transition: 'opacity 0.2s ease-out',
  }), []);

  return (
    <Comp
      ref={ref}
      className={cn("relative will-change-transform transition-transform duration-200 ease-out", className)}
      style={style as React.CSSProperties}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      {...props}
    >
      <div className="w-full h-full transform-style-3d">
        {children}
        <div style={glareStyle}>
            <div className="group-hover:opacity-100" style={glareEffectStyle} />
        </div>
      </div>
    </Comp>
  );
}
