
'use client';
import { cn } from "@/lib/utils";
import React from 'react';

type StatCardProps = {
    platform: string;
    children: React.ReactNode;
    className?: string;
    isInteractive?: boolean;
    href?: string;
}

export const StatCard = ({ platform, children, className, isInteractive = true, href }: StatCardProps) => {
    const Component = isInteractive ? 'a' : 'div';
    
    const handleTap = (e: React.MouseEvent | React.TouchEvent) => {
      if (!isInteractive) return;

      if (navigator.vibrate) {
        navigator.vibrate(50);
      }

      const card = e.currentTarget as HTMLElement;
      const rect = card.getBoundingClientRect();
      let ripple = card.querySelector('.ripple') as HTMLElement;
      if (!ripple) {
        ripple = document.createElement('span');
        ripple.className = 'ripple';
        card.appendChild(ripple);
      }
      
      const x = ('touches' in e ? e.touches[0].clientX : e.clientX) - rect.left;
      const y = ('touches' in e ? e.touches[0].clientY : e.clientY) - rect.top;
      
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;

      ripple.addEventListener('animationend', () => {
        if(ripple.parentElement === card) {
          card.removeChild(ripple);
        }
      });
    }

    const componentProps = isInteractive ? {
        href: href,
        target: "_blank",
        rel: "noopener noreferrer",
        "aria-label": `Open Big Nyagz on ${platform}`,
        onMouseDown: handleTap,
        onTouchStart: handleTap,
    } : {
        "aria-label": `Statistics for Big Nyagz on ${platform}`
    };
    
    return (
        <Component
            {...componentProps}
            className={cn(
                "group relative block p-4 md:p-6 rounded-xl overflow-hidden transition-all duration-300",
                "bg-card/60 border border-white/10 backdrop-blur-lg",
                "shadow-[0_8px_24px_rgba(0,0,0,0.3)]",
                isInteractive ? "transform hover:-translate-y-1 active:scale-[0.98] cursor-pointer" : "cursor-default",
                className
            )}
        >
            <div className={cn("absolute inset-0 transition-all duration-300 opacity-0",
                isInteractive && "group-hover:opacity-100",
                "bg-gradient-to-br"
            )} />

            <div className="relative z-10 h-full">
                {children}
            </div>

            <div className={cn(
                "absolute -inset-px rounded-xl border-2 border-transparent transition-all duration-300",
                isInteractive && "group-hover:border-current opacity-0 group-hover:opacity-30"
            )} />
             <style jsx global>{`
              .ripple {
                position: absolute;
                border-radius: 50%;
                background-color: rgba(255, 255, 255, 0.3);
                transform: scale(0);
                animation: ripple-effect 600ms linear;
                pointer-events: none;
                width: 100px;
                height: 100px;
              }

              @keyframes ripple-effect {
                to {
                  transform: scale(4);
                  opacity: 0;
                }
              }
            `}</style>
        </Component>
    )
}
