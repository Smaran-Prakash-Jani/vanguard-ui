import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export interface HeroProps {
  title: ReactNode;
  description: ReactNode;
  /** Buttons. The first should be the primary action. */
  actions?: ReactNode;
  /** A line under the actions: a reassurance, not a slogan ("Free for 10 monitors. No card."). */
  note?: ReactNode;
  /** The visual: ideally a live product panel built from real components, not a screenshot. */
  aside?: ReactNode;
  className?: string;
}

/** The opening of a landing page: words on the left, the product on the right. Put a Backdrop behind the page.
 *  Like every block, it responds to the width of its container, not the window. */
export function Hero({ title, description, actions, note, aside, className }: HeroProps) {
  return (
    <section data-slot="hero" className={cn('@container', className)}>
      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] items-center gap-12 px-4 pt-16 pb-20 sm:px-6 @5xl:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] @5xl:pt-24">
        <div className="flex min-w-0 max-w-xl flex-col gap-6">
          <h1 className="text-title-1 font-semibold text-balance text-ink @2xl:text-[3.75rem] @2xl:leading-[1.04]">{title}</h1>
          <p className="text-lead text-pretty text-ink-2">{description}</p>
          {actions && <div className="flex flex-wrap items-center gap-3 pt-2">{actions}</div>}
          {note && <div className="text-small text-ink-2">{note}</div>}
        </div>
        {aside && <div className="min-w-0">{aside}</div>}
      </div>
    </section>
  );
}
