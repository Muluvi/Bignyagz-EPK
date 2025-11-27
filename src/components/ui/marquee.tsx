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
  return (
    <div
      className={cn("overflow-x-hidden w-full", className)}
      {...props}
    >
      <div
        className={cn(
          "flex w-max animate-marquee items-center gap-8",
          reverse && "marquee-reverse",
          pauseOnHover && "group-hover/marquee:pause"
        )}
        style={{ "--duration": duration, "--gap": "2rem" } as React.CSSProperties}
      >
        {children}
      </div>
    </div>
  );
}
