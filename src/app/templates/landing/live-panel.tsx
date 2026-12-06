'use client';

import { useEffect, useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Sparkline } from '@/components/charts/sparkline';
import { MONITORS, REGIONS, STATUS_LABEL, STATUS_TONE, formatMs } from '../_nightjar/data';

const SHOWN = [MONITORS[0]!, MONITORS[2]!, MONITORS[3]!, MONITORS[5]!, MONITORS[1]!];

/** The hero's product panel: real kit components on fake data that keeps checking. */
export function LivePanel() {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => !document.hidden && setTick((t) => t + 1), 2000);
    return () => clearInterval(id);
  }, []);
  const slow = SHOWN.filter((m) => m.status !== 'up').length;
  return (
    <Card depth={2} shape="overlay" className="gap-0 p-0">
      <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-4">
        <div className="flex flex-col">
          <span className="text-small font-semibold text-ink">Acme production</span>
          <span className="text-caption text-ink-2">Checking from 6 regions every 30 seconds</span>
        </div>
        <Badge tone={slow ? 'warn' : 'good'} dot>
          {slow ? `${slow} slow` : 'All up'}
        </Badge>
      </div>
      <ul className="flex flex-col p-2">
        {SHOWN.map((m, i) => {
          const at = (tick + i * 3) % 24;
          const trend = [...m.trend.slice(at), ...m.trend.slice(0, at)];
          const ms = trend[23]!;
          return (
            <li
              key={m.id}
              className="grid grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-4 rounded-[0.75rem] px-3 py-2.5 odd:bg-white/3 sm:grid-cols-[minmax(0,1fr)_5rem_4.5rem_4.5rem]"
            >
              <span className="flex min-w-0 flex-col">
                <span className="truncate text-small font-medium text-ink">{m.name}</span>
                <span className="truncate text-caption text-ink-2">{REGIONS[(i + tick) % REGIONS.length]}</span>
              </span>
              <Sparkline
                data={trend.slice(-12)}
                label={`${m.name} response time, last 12 checks`}
                color="var(--vg-chart-1)"
                className="hidden h-6 sm:block"
              />
              <span className="readout text-right text-small text-ink-2">{formatMs(ms)}</span>
              <Badge tone={STATUS_TONE[m.status]} dot className="justify-self-end">
                {STATUS_LABEL[m.status]}
              </Badge>
            </li>
          );
        })}
      </ul>
      <div className="flex items-center justify-between border-t border-line px-5 py-3 text-caption text-ink-2">
        <span>Last check {(tick % 15) * 2 + 1}s ago</span>
        <span className="readout">99.98% this month</span>
      </div>
    </Card>
  );
}
