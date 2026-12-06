import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

/** A key on the keyboard, for shortcuts. Group several with KbdGroup: ⌘ K. */
export function Kbd({ className, ...props }: ComponentProps<'kbd'>) {
  return (
    <kbd
      data-slot="kbd"
      className={cn(
        'inline-flex h-5 min-w-5 items-center justify-center rounded-[0.3125rem] bg-surface-3 px-1 font-sans! text-caption font-medium text-ink-2',
        'shadow-[inset_0_-1px_0_rgb(0_0_0/0.5),inset_0_0_0_1px_var(--vg-line)] [font-stretch:100%]',
        className,
      )}
      {...props}
    />
  );
}

export function KbdGroup({ className, ...props }: ComponentProps<'span'>) {
  return <span data-slot="kbd-group" className={cn('inline-flex items-center gap-0.5', className)} {...props} />;
}
