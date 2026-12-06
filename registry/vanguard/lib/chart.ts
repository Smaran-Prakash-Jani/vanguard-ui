import { useEffect, useRef, useState } from 'react';

/** The three chart colours, in order. A fourth series folds into "Other" or a second chart. */
export const CHART_COLORS = ['var(--vg-chart-1)', 'var(--vg-chart-2)', 'var(--vg-chart-3)'] as const;

/** Round tick values: 0, 50, 100, 150… covering `max` in about `count` steps. */
export function niceTicks(max: number, count = 4): number[] {
  if (!(max > 0)) return [0, 1];
  const raw = max / count;
  const mag = 10 ** Math.floor(Math.log10(raw));
  const n = raw / mag;
  const step = (n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10) * mag;
  const ticks: number[] = [];
  for (let v = 0; v <= Math.ceil(max / step) * step + step / 1e6; v += step) ticks.push(Number(v.toPrecision(12)));
  return ticks;
}

/** Tick labels in full under 10,000, compact above (10K, 20K). */
export function formatTick(v: number, top: number) {
  if (top >= 10_000) return new Intl.NumberFormat('en', { notation: 'compact' }).format(v);
  return v.toLocaleString('en');
}

/** Width of an element, updated as it resizes. 0 until measured on the client. */
export function useWidth<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setWidth(Math.round(entry!.contentRect.width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, width] as const;
}
