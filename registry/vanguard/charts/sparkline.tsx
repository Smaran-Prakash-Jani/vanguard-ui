import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

export interface SparklineProps extends Omit<ComponentProps<'svg'>, 'children'> {
  className?: string;
  data: number[];
  /** Describe the trend for screen readers, e.g. "Response time, last 24 hours, steady around 140 ms". */
  label: string;
  /** One of the chart colours. */
  color?: string;
}

/** A trend in a few pixels, for stat tiles. No axes and no hover: the number beside it is the reading. */
export function Sparkline({ data, label, color = 'var(--vg-chart-1)', className, ...props }: SparklineProps) {
  const id = `spark-${label.replace(/[^a-z0-9]/gi, '').slice(0, 24)}`;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const span = max - min || 1;
  const pts = data.map((v, i) => [(i / Math.max(1, data.length - 1)) * 100, 30 - ((v - min) / span) * 26] as const);
  const line = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(2)},${y.toFixed(2)}`).join('');
  const last = pts[pts.length - 1];
  return (
    <span role="img" aria-label={label} className={cn('relative block h-8 w-full', className)}>
      <svg
        aria-hidden
        viewBox="0 0 100 32"
        preserveAspectRatio="none"
        className="absolute inset-0 size-full overflow-visible"
        {...props}
      >
        <defs>
          <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor={color} stopOpacity="0.28" />
            <stop offset="1" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={`${line}L100,32L0,32Z`} fill={`url(#${id})`} />
        <path
          d={line}
          fill="none"
          stroke={color}
          strokeWidth="2"
          strokeLinejoin="round"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      {last && (
        <span
          aria-hidden
          className="absolute size-2 -translate-1/2 rounded-full ring-2 ring-surface-2"
          style={{ left: `${last[0]}%`, top: `${(last[1] / 32) * 100}%`, backgroundColor: color }}
        />
      )}
    </span>
  );
}
