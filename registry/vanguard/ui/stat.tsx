import type { ComponentProps, ReactNode } from 'react';
import { ArrowDownRightIcon, ArrowUpRightIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface StatProps extends Omit<ComponentProps<'div'>, 'children'> {
  label: string;
  value: ReactNode;
  /** The change, e.g. "12%". `good` decides the colour, `direction` the arrow; they are not always the same. */
  delta?: { value: string; direction: 'up' | 'down'; good: boolean; label?: string };
  /** A sparkline or other small figure under the number. */
  children?: ReactNode;
}

/** A headline number with its label and change. The change always carries an arrow and words, not just colour. */
export function Stat({ label, value, delta, children, className, ...props }: StatProps) {
  const Arrow = delta?.direction === 'down' ? ArrowDownRightIcon : ArrowUpRightIcon;
  return (
    <div data-slot="stat" className={cn('flex min-w-0 flex-col gap-1', className)} {...props}>
      <span className="text-small text-ink-2">{label}</span>
      <span className="readout text-title-2 font-semibold text-ink">{value}</span>
      {delta && (
        <span className={cn('flex items-center gap-1 text-caption', delta.good ? 'text-good' : 'text-bad')}>
          <Arrow aria-hidden className="size-3.5" />
          <span className="readout">{delta.value}</span>
          <span className="text-ink-2">{delta.label ?? (delta.direction === 'up' ? 'higher' : 'lower')}</span>
        </span>
      )}
      {children && <div className="mt-2">{children}</div>}
    </div>
  );
}
