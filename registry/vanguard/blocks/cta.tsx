import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { Backdrop, type Lighting } from '@/components/ui/backdrop';

export interface CTAProps {
  title: string;
  description?: string;
  actions: ReactNode;
  lighting?: Lighting;
  className?: string;
}

/** The closing ask. Brings its own light so the glass reads even on a dark stretch of page. */
export function CTA({ title, description, actions, lighting = 'split', className }: CTAProps) {
  return (
    <section data-slot="cta" className={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6', className)}>
      <div className="relative isolate overflow-hidden rounded-overlay px-6 py-16 shadow-[inset_0_0_0_1px_var(--vg-line)] sm:px-12">
        <Backdrop lighting={lighting} intensity={1.1} />
        <div className="glass mx-auto flex max-w-2xl flex-col items-center gap-5 rounded-overlay px-6 py-10 text-center sm:px-10">
          <h2 className="text-title-2 font-semibold text-balance text-ink">{title}</h2>
          {description && <p className="text-body text-ink-2">{description}</p>}
          <div className="flex flex-wrap justify-center gap-3 pt-1">{actions}</div>
        </div>
      </div>
    </section>
  );
}
