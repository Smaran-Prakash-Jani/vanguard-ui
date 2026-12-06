import type { ComponentProps, ReactNode } from 'react';
import { cn } from '@/lib/utils';

export interface EmptyStateProps extends Omit<ComponentProps<'div'>, 'title'> {
  icon?: ReactNode;
  title: string;
  description?: string;
  /** The next step. An empty screen is an invitation to act. */
  action?: ReactNode;
}

export function EmptyState({ icon, title, description, action, className, ...props }: EmptyStateProps) {
  return (
    <div data-slot="empty-state" className={cn('flex flex-col items-center gap-3 px-6 py-12 text-center', className)} {...props}>
      {icon && (
        <div className="mb-1 flex size-11 items-center justify-center rounded-panel bg-surface-2 text-ink-2 shadow-[inset_0_1px_0_rgb(255_255_255/0.08),inset_0_0_0_1px_var(--vg-line)] [&_svg]:size-5">
          {icon}
        </div>
      )}
      <h3 className="text-body font-semibold text-ink">{title}</h3>
      {description && <p className="max-w-sm text-small text-ink-2">{description}</p>}
      {action && <div className="mt-2 flex flex-wrap justify-center gap-2">{action}</div>}
    </div>
  );
}
