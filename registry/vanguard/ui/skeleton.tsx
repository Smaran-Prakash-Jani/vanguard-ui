import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

/** A placeholder while content loads. Match the size of what will replace it so nothing jumps. */
export function Skeleton({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      data-slot="skeleton"
      aria-hidden
      className={cn('animate-pulse rounded-control bg-surface-3 [animation-duration:1.6s]', className)}
      {...props}
    />
  );
}
