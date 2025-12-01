
import * as React from 'react';
import { cn } from '@/lib/utils';

const Blockquote = React.forwardRef<
  HTMLQuoteElement,
  React.HTMLAttributes<HTMLQuoteElement>
>(({ className, children, ...props }, ref) => (
  <blockquote
    ref={ref}
    className={cn(
      'relative border-transparent pl-6 italic text-foreground/90',
      className
    )}
    {...props}
  >
     <div className="absolute left-0 top-1/2 -translate-y-1/2 h-full w-1 bg-gradient-to-b from-primary to-accent rounded-full" />
    {children}
  </blockquote>
));
Blockquote.displayName = 'Blockquote';

export { Blockquote };
