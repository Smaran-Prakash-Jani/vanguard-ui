'use client';

import { useState, type KeyboardEvent, type PointerEvent } from 'react';
import { cn } from '@/lib/utils';
import { CHART_COLORS, formatTick, niceTicks, useWidth } from '@/lib/chart';
import { ChartFrame, ChartTooltip, type ChartView } from '@/components/charts/chart-frame';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

export interface AreaChartProps {
  /** Names the chart for screen readers and the table view. Show a visible heading next to it too. */
  title: string;
  /** One row per point: `x` is the label on the horizontal axis, the rest are series values. */
  data: ({ x: string } & Record<string, number | string>)[];
  /** Up to three series, drawn in the chart colours in this order. One series is filled; more are lines. */
  series: { key: string; name: string }[];
  formatValue?: (v: number) => string;
  height?: number;
  className?: string;
}

const PAD = { top: 10, right: 8, bottom: 26, left: 44 };

/** Values over time. Hover or focus the plot and use arrow keys to read exact points. */
export function AreaChart({
  title,
  data,
  series,
  formatValue = (v) => v.toLocaleString('en'),
  height = 220,
  className,
}: AreaChartProps) {
  const [view, setView] = useState<ChartView>('chart');
  const [ref, width] = useWidth<HTMLDivElement>();
  const [active, setActive] = useState<number | null>(null);
  const shown = series.slice(0, 3);
  const n = data.length;
  const val = (d: (typeof data)[number], key: string) => Number(d[key]);
  const ticks = niceTicks(Math.max(0, ...data.flatMap((d) => shown.map((s) => val(d, s.key)))));
  const top = ticks[ticks.length - 1]!;
  const innerW = Math.max(0, width - PAD.left - PAD.right);
  const innerH = height - PAD.top - PAD.bottom;
  const x = (i: number) => PAD.left + (n <= 1 ? innerW / 2 : (i / (n - 1)) * innerW);
  const y = (v: number) => PAD.top + innerH - (v / top) * innerH;
  const line = (key: string) => data.map((d, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(val(d, key)).toFixed(1)}`).join('');
  const labelIdx = [...new Set([0, Math.round((n - 1) / 2), n - 1])];
  const last = data[n - 1];
  const summary = last
    ? `${title}. ${n} points from ${data[0]!.x} to ${last.x}. Latest: ${shown.map((s) => `${s.name} ${formatValue(val(last, s.key))}`).join(', ')}. Use the arrow keys to read each point.`
    : title;

  const onPointer = (e: PointerEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const i = Math.round(((e.clientX - rect.left - PAD.left) / Math.max(1, innerW)) * (n - 1));
    setActive(Math.min(n - 1, Math.max(0, i)));
  };
  const onKey = (e: KeyboardEvent<SVGSVGElement>) => {
    const cur = active ?? n - 1;
    const next = { ArrowLeft: cur - 1, ArrowRight: cur + 1, Home: 0, End: n - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setActive(Math.min(n - 1, Math.max(0, next)));
  };
  const point = active !== null ? data[active] : undefined;

  return (
    <ChartFrame title={title} series={shown} view={view} onViewChange={setView} className={className}>
      {view === 'chart' ? (
        <div ref={ref} className="relative" style={{ height }}>
          {width > 0 && (
            <svg
              width={width}
              height={height}
              role="img"
              aria-label={summary}
              tabIndex={0}
              onPointerMove={onPointer}
              onPointerLeave={() => setActive(null)}
              onKeyDown={onKey}
              onFocus={() => setActive((a) => a ?? n - 1)}
              onBlur={() => setActive(null)}
              className="block touch-pan-y rounded-[0.25rem] outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gel"
            >
              <defs>
                <linearGradient id={`${title}-fill`.replace(/\W/g, '')} x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0" stopColor={CHART_COLORS[0]} stopOpacity="0.32" />
                  <stop offset="1" stopColor={CHART_COLORS[0]} stopOpacity="0" />
                </linearGradient>
              </defs>
              {ticks.map((t) => (
                <g key={t}>
                  <line x1={PAD.left} x2={width - PAD.right} y1={y(t)} y2={y(t)} stroke="var(--vg-line)" />
                  <text x={PAD.left - 8} y={y(t)} dy="0.32em" textAnchor="end" className="readout fill-ink-2 text-[11px]">
                    {formatTick(t, top)}
                  </text>
                </g>
              ))}
              {labelIdx.map((i) => (
                <text
                  key={i}
                  x={x(i)}
                  y={height - 6}
                  textAnchor={i === 0 ? 'start' : i === n - 1 ? 'end' : 'middle'}
                  className="fill-ink-2 text-[11px]"
                >
                  {data[i]!.x}
                </text>
              ))}
              {shown.length === 1 && (
                <path
                  d={`${line(shown[0]!.key)}L${x(n - 1)},${y(0)}L${x(0)},${y(0)}Z`}
                  fill={`url(#${`${title}-fill`.replace(/\W/g, '')})`}
                />
              )}
              {shown.map((s, si) => (
                <path
                  key={s.key}
                  d={line(s.key)}
                  fill="none"
                  stroke={CHART_COLORS[si]}
                  strokeWidth="2"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
              ))}
              {point && active !== null && (
                <g>
                  <line x1={x(active)} x2={x(active)} y1={PAD.top} y2={PAD.top + innerH} stroke="var(--vg-line-strong)" />
                  {shown.map((s, si) => (
                    <circle
                      key={s.key}
                      cx={x(active)}
                      cy={y(val(point, s.key))}
                      r="4"
                      fill={CHART_COLORS[si]}
                      stroke="var(--vg-surface-2)"
                      strokeWidth="2"
                    />
                  ))}
                </g>
              )}
            </svg>
          )}
          {point && active !== null && (
            <ChartTooltip left={x(active)} width={width}>
              <div className="mb-1 text-ink-2">{point.x}</div>
              {shown.map((s, si) => (
                <div key={s.key} className="flex items-center gap-2">
                  <span aria-hidden className="h-0.5 w-3 rounded-full" style={{ backgroundColor: CHART_COLORS[si] }} />
                  <span className="flex-1 text-ink-2">{s.name}</span>
                  <span className="readout font-medium text-ink">{formatValue(val(point, s.key))}</span>
                </div>
              ))}
            </ChartTooltip>
          )}
          <p aria-live="polite" className="sr-only">
            {point ? `${point.x}: ${shown.map((s) => `${s.name} ${formatValue(val(point, s.key))}`).join(', ')}` : ''}
          </p>
        </div>
      ) : (
        <div className={cn('max-h-80 overflow-y-auto rounded-control bg-surface-1')}>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead scope="col">Time</TableHead>
                {shown.map((s) => (
                  <TableHead key={s.key} scope="col" className="text-right">
                    {s.name}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.map((d) => (
                <TableRow key={d.x}>
                  <TableCell className="text-ink-2">{d.x}</TableCell>
                  {shown.map((s) => (
                    <TableCell key={s.key} className="readout text-right">
                      {formatValue(val(d, s.key))}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </ChartFrame>
  );
}
