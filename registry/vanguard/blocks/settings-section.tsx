import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { Card } from '@/components/ui/card';

export interface SettingsSectionProps {
  title: string;
  description?: string;
  children: ReactNode;
  /** Usually the save button, right-aligned. */
  footer?: ReactNode;
  /** "danger" for irreversible settings: a red title and a red-tinted edge. */
  tone?: 'default' | 'danger';
  className?: string;
}

/** One group of settings: what it is on the left, the controls on the right. */
export function SettingsSection({ title, description, children, footer, tone = 'default', className }: SettingsSectionProps) {
  const id = `settings-${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
  return (
    <section aria-labelledby={id} data-slot="settings-section" className={cn('@container', className)}>
      <div className="grid gap-4 @3xl:grid-cols-[15rem_minmax(0,1fr)] @3xl:gap-10">
        <div className="flex flex-col gap-1.5">
          <h2 id={id} className={cn('text-body font-semibold', tone === 'danger' ? 'text-bad' : 'text-ink')}>
            {title}
          </h2>
          {description && <p className="text-small text-ink-2">{description}</p>}
        </div>
        <Card
          className={cn(
            'gap-0 p-0',
            tone === 'danger' && 'shadow-[inset_0_1px_0_0_rgb(242_118_109/0.35),inset_0_0_0_1px_rgb(242_118_109/0.18)]',
          )}
        >
          <div className="flex flex-col gap-5 p-6">{children}</div>
          {footer && <div className="flex items-center justify-end gap-3 border-t border-line px-6 py-3.5">{footer}</div>}
        </Card>
      </div>
    </section>
  );
}
