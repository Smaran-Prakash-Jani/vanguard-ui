import type { ReactNode } from 'react';

export function PageHeader({ title, description, actions }: { title: string; description?: ReactNode; actions?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4 px-1 pt-3 pb-2">
      <div className="flex min-w-0 flex-col gap-1">
        <h1 className="text-title-2 font-semibold text-ink">{title}</h1>
        {description && <div className="text-small text-ink-2">{description}</div>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}
