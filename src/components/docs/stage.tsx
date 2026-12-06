'use client';

import { useState, type ReactNode } from 'react';
import { Backdrop, type Lighting } from '@/components/ui/backdrop';
import { SegmentedControl, SegmentedControlItem } from '@/components/ui/segmented-control';
import { cn } from '@/lib/utils';

const SETUPS: { value: Lighting; label: string }[] = [
  { value: 'key', label: 'Key' },
  { value: 'rim', label: 'Rim' },
  { value: 'split', label: 'Split' },
  { value: 'off', label: 'Off' },
];

/** A lit preview area for docs. The lighting switch shows how glass depends on what is behind it. */
export function Stage({
  children,
  lighting: initial = 'split',
  controls = true,
  className,
  contentClassName,
}: {
  children: ReactNode;
  lighting?: Lighting;
  controls?: boolean;
  className?: string;
  contentClassName?: string;
}) {
  const [lighting, setLighting] = useState<Lighting>(initial);
  return (
    <figure
      className={cn(
        'relative isolate flex flex-col overflow-hidden rounded-overlay bg-canvas shadow-[inset_0_0_0_1px_var(--vg-line)]',
        className,
      )}
    >
      <Backdrop lighting={lighting} />
      <div className={cn('flex min-w-0 flex-1 items-center justify-center p-4 sm:p-10', contentClassName)}>{children}</div>
      {controls && (
        <figcaption className="flex items-center justify-between gap-3 px-4 pb-4">
          <SegmentedControl aria-label="Lighting" value={lighting} onValueChange={(v) => setLighting(v as Lighting)}>
            {SETUPS.map((s) => (
              <SegmentedControlItem key={s.value} value={s.value}>
                {s.label}
              </SegmentedControlItem>
            ))}
          </SegmentedControl>
          {lighting === 'off' && (
            <span className="text-caption text-ink-2">No light behind the glass, so there is nothing to frost.</span>
          )}
        </figcaption>
      )}
    </figure>
  );
}
