'use client';

import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { CHART_COLORS } from '@/lib/chart';
import { SegmentedControl, SegmentedControlItem } from '@/components/ui/segmented-control';

export type ChartView = 'chart' | 'table';

/** Shared chrome for charts: legend (for two or more series) and the chart/table switch. */
export function ChartFrame({
  title,
  series,
  view,
  onViewChange,
  className,
  children,
}: {
  title: string;
  series: { name: string }[];
  view: ChartView;
  onViewChange: (v: ChartView) => void;
  className?: string;
  children: ReactNode;
}) {
  return (
    <figure className={cn('flex min-w-0 flex-col gap-3', className)}>
      <figcaption className="sr-only">{title}</figcaption>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        {series.length > 1 && (
          <ul aria-label="Legend" className="flex flex-wrap gap-x-4 gap-y-1 text-caption text-ink-2">
            {series.map((s, i) => (
              <li key={s.name} className="flex items-center gap-1.5">
                <span aria-hidden className="h-0.5 w-3 rounded-full" style={{ backgroundColor: CHART_COLORS[i] }} />
                {s.name}
              </li>
            ))}
          </ul>
        )}
        <SegmentedControl
          aria-label={`${title}: show as`}
          value={view}
          onValueChange={(v) => onViewChange(v as ChartView)}
          className="ml-auto p-0.5"
        >
          <SegmentedControlItem value="chart" className="h-6 px-2 text-caption">
            Chart
          </SegmentedControlItem>
          <SegmentedControlItem value="table" className="h-6 px-2 text-caption">
            Table
          </SegmentedControlItem>
        </SegmentedControl>
      </div>
      {children}
    </figure>
  );
}

/** The hover/focus readout. Solid, never glass, so it stays legible over the plot. */
export function ChartTooltip({ left, width, children }: { left: number; width: number; children: ReactNode }) {
  const flip = left > width - 176;
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute top-1 z-10 min-w-36 rounded-[0.5rem] bg-surface-3 px-2.5 py-2 text-caption shadow-[inset_0_1px_0_rgb(255_255_255/0.08),0_0_0_1px_var(--vg-line-strong),0_8px_24px_-8px_rgb(0_0_0/0.8)]"
      style={flip ? { right: width - left + 12 } : { left: left + 12 }}
    >
      {children}
    </div>
  );
}
