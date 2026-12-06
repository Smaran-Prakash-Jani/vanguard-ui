'use client';

import { useState, type KeyboardEvent } from 'react';
import { CHART_COLORS, formatTick, niceTicks, useWidth } from '@/lib/chart';
import { ChartFrame, ChartTooltip, type ChartView } from '@/components/charts/chart-frame';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

export interface BarChartProps {
  /** Names the chart for screen readers and the table view. Show a visible heading next to it too. */
  title: string;
  data: { label: string; value: number }[];
  /** What one value counts, for the table header, e.g. "Incidents". */
  valueName?: string;
  formatValue?: (v: number) => string;
  height?: number;
  className?: string;
}

const PAD = { top: 10, right: 4, bottom: 26, left: 40 };

/** Columns from a single baseline. Bars are capped at 24 px wide; hover or arrow keys read each one. */
export function BarChart({
  title,
  data,
  valueName = 'Value',
  formatValue = (v) => v.toLocaleString('en'),
  height = 200,
  className,
}: BarChartProps) {
  const [view, setView] = useState<ChartView>('chart');
  const [ref, width] = useWidth<HTMLDivElement>();
  const [active, setActive] = useState<number | null>(null);
  const n = data.length;
  const ticks = niceTicks(Math.max(0, ...data.map((d) => d.value)));
  const top = ticks[ticks.length - 1]!;
  const innerW = Math.max(0, width - PAD.left - PAD.right);
  const innerH = height - PAD.top - PAD.bottom;
  const band = innerW / Math.max(1, n);
  const barW = Math.max(2, Math.min(24, band - 2, band * 0.62));
  const y = (v: number) => PAD.top + innerH - (v / top) * innerH;
  const every = Math.max(1, Math.ceil(n / Math.max(1, Math.floor(innerW / 56))));
  const max = data.reduce((m, d, i) => (d.value > (data[m]?.value ?? -1) ? i : m), 0);
  const summary = `${title}. ${n} bars. Highest: ${data[max]?.label} at ${formatValue(data[max]?.value ?? 0)}. Use the arrow keys to read each bar.`;

  const bar = (i: number, v: number) => {
    const x0 = PAD.left + band * i + (band - barW) / 2;
    const x1 = x0 + barW;
    const base = y(0);
    const yt = y(v);
    const r = Math.min(4, barW / 2, base - yt);
    if (base - yt <= 0) return '';
    return `M${x0},${base}V${yt + r}Q${x0},${yt} ${x0 + r},${yt}H${x1 - r}Q${x1},${yt} ${x1},${yt + r}V${base}Z`;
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
    <ChartFrame title={title} series={[{ name: valueName }]} view={view} onViewChange={setView} className={className}>
      {view === 'chart' ? (
        <div ref={ref} className="relative" style={{ height }}>
          {width > 0 && (
            <svg
              width={width}
              height={height}
              role="img"
              aria-label={summary}
              tabIndex={0}
              onKeyDown={onKey}
              onFocus={() => setActive((a) => a ?? n - 1)}
              onBlur={() => setActive(null)}
              onPointerLeave={() => setActive(null)}
              className="block rounded-[0.25rem] outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gel"
            >
              {ticks.map((t) => (
                <g key={t}>
                  <line x1={PAD.left} x2={width - PAD.right} y1={y(t)} y2={y(t)} stroke="var(--vg-line)" />
                  <text x={PAD.left - 8} y={y(t)} dy="0.32em" textAnchor="end" className="readout fill-ink-2 text-[11px]">
                    {formatTick(t, top)}
                  </text>
                </g>
              ))}
              {data.map((d, i) => (
                <g key={d.label}>
                  <path
                    d={bar(i, d.value)}
                    fill={CHART_COLORS[0]}
                    opacity={active === null || active === i ? 1 : 0.45}
                    className="transition-opacity duration-(--vg-dur-press)"
                  />
                  {/* the hit target is the whole column, wider and taller than the bar */}
                  <rect
                    x={PAD.left + band * i}
                    y={PAD.top}
                    width={band}
                    height={innerH}
                    fill="transparent"
                    onPointerEnter={() => setActive(i)}
                  />
                  {i % every === 0 && (
                    <text
                      x={PAD.left + band * i + band / 2}
                      y={height - 6}
                      textAnchor="middle"
                      className="fill-ink-2 text-[11px]"
                    >
                      {d.label}
                    </text>
                  )}
                </g>
              ))}
            </svg>
          )}
          {point && active !== null && (
            <ChartTooltip left={PAD.left + band * active + band / 2} width={width}>
              <div className="mb-1 text-ink-2">{point.label}</div>
              <div className="flex items-center gap-2">
                <span className="flex-1 text-ink-2">{valueName}</span>
                <span className="readout font-medium text-ink">{formatValue(point.value)}</span>
              </div>
            </ChartTooltip>
          )}
          <p aria-live="polite" className="sr-only">
            {point ? `${point.label}: ${formatValue(point.value)}` : ''}
          </p>
        </div>
      ) : (
        <div className="max-h-80 overflow-y-auto rounded-control bg-surface-1">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead scope="col">Label</TableHead>
                <TableHead scope="col" className="text-right">
                  {valueName}
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.map((d) => (
                <TableRow key={d.label}>
                  <TableCell className="text-ink-2">{d.label}</TableCell>
                  <TableCell className="readout text-right">{formatValue(d.value)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </ChartFrame>
  );
}
