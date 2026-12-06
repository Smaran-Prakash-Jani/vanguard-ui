import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';
import { glassVariants, type GlassProps } from '@/components/ui/glass';

/** A glass panel with a header, body and footer. Sits directly on a Backdrop. */
export function Card({ depth = 1, shape = 'panel', className, ...props }: GlassProps) {
  return (
    <div
      data-slot="card"
      className={cn(glassVariants({ depth, shape }), 'flex flex-col gap-5 p-6 text-ink', className)}
      {...props}
    />
  );
}

export function CardHeader({ className, ...props }: ComponentProps<'div'>) {
  return <div data-slot="card-header" className={cn('flex flex-col gap-1.5', className)} {...props} />;
}

/** An h3 by default. Pick the level that fits the page with `as`, e.g. `as="h2"`. */
export function CardTitle({
  as: Tag = 'h3',
  className,
  ...props
}: ComponentProps<'h3'> & { as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' }) {
  return <Tag data-slot="card-title" className={cn('text-title-3 font-semibold text-ink', className)} {...props} />;
}

export function CardDescription({ className, ...props }: ComponentProps<'p'>) {
  return <p data-slot="card-description" className={cn('text-small text-ink-2', className)} {...props} />;
}

export function CardContent({ className, ...props }: ComponentProps<'div'>) {
  return <div data-slot="card-content" className={cn('flex flex-col gap-4', className)} {...props} />;
}

export function CardFooter({ className, ...props }: ComponentProps<'div'>) {
  return <div data-slot="card-footer" className={cn('flex items-center gap-3', className)} {...props} />;
}
