import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export interface FooterColumn {
  title: string;
  links: { label: string; href: string }[];
}

/** Site footer: brand and a line about it, link columns, and the small print. */
export function Footer({
  brand,
  blurb,
  columns,
  note,
  className,
}: {
  brand: ReactNode;
  blurb?: string;
  columns: FooterColumn[];
  note?: ReactNode;
  className?: string;
}) {
  return (
    <footer data-slot="footer" className={cn('@container border-t border-line', className)}>
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-10 px-4 py-14 sm:px-6 @3xl:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div className="col-span-2 flex max-w-xs flex-col gap-3 @3xl:col-span-1">
          {brand}
          {blurb && <p className="text-small text-ink-2">{blurb}</p>}
        </div>
        {columns.map((c) => (
          <nav key={c.title} aria-label={c.title} className="flex flex-col gap-3 text-small">
            <h2 className="font-medium text-ink">{c.title}</h2>
            {c.links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="w-fit rounded-[0.25rem] text-ink-2 transition-colors hover:text-ink focus-ring"
              >
                {l.label}
              </a>
            ))}
          </nav>
        ))}
      </div>
      {note && <div className="mx-auto max-w-6xl border-t border-line px-4 py-6 text-caption text-ink-3 sm:px-6">{note}</div>}
    </footer>
  );
}
