import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export interface Feature {
  icon?: ReactNode;
  title: string;
  description: string;
}

/** What the product does, in short claims. Rules between items instead of boxes, so it reads as a list. */
export function FeatureGrid({
  title,
  description,
  features,
  className,
}: {
  title?: string;
  description?: string;
  features: Feature[];
  className?: string;
}) {
  return (
    <section
      data-slot="feature-grid"
      className={cn('@container mx-auto flex max-w-6xl flex-col gap-12 px-4 py-20 sm:px-6', className)}
    >
      {(title || description) && (
        <div className="flex max-w-2xl flex-col gap-3">
          {title && <h2 className="text-title-2 font-semibold text-balance text-ink">{title}</h2>}
          {description && <p className="text-lead text-ink-2">{description}</p>}
        </div>
      )}
      <ul className="grid gap-x-10 gap-y-10 @xl:grid-cols-2 @4xl:grid-cols-3">
        {features.map((f) => (
          <li key={f.title} className="flex flex-col gap-2 border-t border-line pt-5">
            {f.icon && <span className="mb-2 flex text-ink-2 [&_svg]:size-5">{f.icon}</span>}
            <h3 className="text-body font-semibold text-ink">{f.title}</h3>
            <p className="text-small text-ink-2">{f.description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
