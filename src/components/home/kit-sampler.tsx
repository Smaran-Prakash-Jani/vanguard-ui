'use client';

import { useState } from 'react';
import { PauseIcon } from 'lucide-react';
import { AreaChart } from '@/components/charts/area-chart';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { SegmentedControl, SegmentedControlItem } from '@/components/ui/segmented-control';
import { Stat } from '@/components/ui/stat';
import { Switch } from '@/components/ui/switch';
import { RESPONSE_24H, RESPONSE_7D } from '@/app/templates/_nightjar/data';

/** A product panel made only of kit components, for the home page hero. */
export function KitSampler() {
  const [range, setRange] = useState<'24h' | '7d'>('24h');
  return (
    <Card depth={2} shape="overlay" className="gap-5 p-5 sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-1">
          <span className="text-body font-semibold text-ink">Checkout API</span>
          <span className="text-small text-ink-2">api.acme.example, from 6 regions</span>
        </div>
        <Badge tone="good" dot>
          Up for 41 days
        </Badge>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <Stat label="Uptime, 30 days" value="99.98%" />
        <Stat label="p95 response" value="164 ms" delta={{ value: '10%', direction: 'down', good: true, label: 'faster' }} />
      </div>
      <div className="flex flex-col gap-2 rounded-panel bg-surface-1 p-3 shadow-[inset_0_0_0_1px_var(--vg-line)]">
        <SegmentedControl
          aria-label="Time range"
          value={range}
          onValueChange={(v) => setRange(v as '24h' | '7d')}
          className="self-start"
        >
          <SegmentedControlItem value="24h">24 hours</SegmentedControlItem>
          <SegmentedControlItem value="7d">7 days</SegmentedControlItem>
        </SegmentedControl>
        <AreaChart
          key={range}
          title={`Checkout API response time, last ${range === '24h' ? '24 hours' : '7 days'}`}
          data={range === '24h' ? RESPONSE_24H : RESPONSE_7D}
          series={[{ key: 'p95', name: 'p95' }]}
          formatValue={(v) => `${v} ms`}
          height={150}
        />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <label className="flex items-center gap-3 text-small text-ink-2">
          <Switch defaultChecked />
          Page the on-call phone
        </label>
        <Button size="sm">
          <PauseIcon />
          Pause
        </Button>
      </div>
    </Card>
  );
}
