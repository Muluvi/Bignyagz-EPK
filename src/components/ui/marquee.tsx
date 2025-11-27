"use client";

import { cn } from "@/lib/utils";
import React, { type ReactNode } from "react";

interface MarqueeProps extends React.HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  duration?: string;
  reverse?: boolean;
  pauseOnHover?: boolean;
}

export function Marquee({
  children,
  duration = "40s",
  reverse = false,
  pauseOnHover = false,
  className,
  ...props
}: MarqueeProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const marqueeRef = React.useRef<HTMLDivElement>(null);

  return (
    <div
      ref={containerRef}
      className={cn("overflow-x-hidden w-full", className)}
      {...props}
    >
      <div
        ref={marqueeRef}
        className={cn(
          "flex w-max animate-marquee items-center gap-8",
          {
            "marquee": !reverse,
            "marquee-reverse": reverse,
            "group-hover/marquee:pause": pauseOnHover,
          }
        )}
        style={{ "--duration": duration, "--gap": "2rem" } as React.CSSProperties}
      >
        {children}
        <div aria-hidden="true" className="flex w-max items-center gap-8">
          {children}
        </div>
      </div>
    </div>
  );
}
