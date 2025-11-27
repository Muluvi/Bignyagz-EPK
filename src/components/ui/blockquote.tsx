import * as React from 'react';
import { cn } from '@/lib/utils';

const Blockquote = React.forwardRef<
  HTMLQuoteElement,
  React.HTMLAttributes<HTMLQuoteElement>
>(({ className, children, ...props }, ref) => (
  <blockquote
    ref={ref}
    className={cn(
      'relative border-l-4 border-accent/50 pl-6 italic text-foreground/90',
      className
    )}
    {...props}
  >
    <div className="absolute -left-3 top-1/2 -translate-y-1/2 h-8 w-1 bg-accent rounded-full" />
    {children}
  </blockquote>
));
Blockquote.displayName = 'Blockquote';

export { Blockquote };
