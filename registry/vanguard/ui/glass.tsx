import type { ComponentProps } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

/**
 * Frosted glass. Only put it directly on a <Backdrop>; anything inside glass uses solid
 * fills (surface-1 to surface-4). Glass on glass muddies the frost and costs a blur per layer.
 */
export const glassVariants = cva('glass', {
  variants: {
    depth: {
      1: 'glass-1',
      2: '',
      3: 'glass-3',
    },
    shape: {
      control: 'rounded-control',
      panel: 'rounded-panel',
      overlay: 'rounded-overlay',
    },
  },
  defaultVariants: { depth: 2, shape: 'panel' },
});

export interface GlassProps extends ComponentProps<'div'>, VariantProps<typeof glassVariants> {}

export function Glass({ depth, shape, className, ...props }: GlassProps) {
  return <div data-slot="glass" className={cn(glassVariants({ depth, shape }), className)} {...props} />;
}
