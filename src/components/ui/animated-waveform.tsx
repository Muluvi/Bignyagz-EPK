'use client';
import { cn } from "@/lib/utils";

export function AnimatedWaveform({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center justify-center gap-1 h-16", className)}>
      {Array.from({ length: 25 }).map((_, i) => (
        <div
          key={i}
          className="w-1 bg-primary/70"
          style={{
            animation: `wave 1.5s ease-in-out ${i * 0.05}s infinite alternate`,
          }}
        />
      ))}
      <style jsx>{`
        @keyframes wave {
          0% {
            transform: scaleY(0.2);
            opacity: 0.3;
          }
          100% {
            transform: scaleY(1);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
}
