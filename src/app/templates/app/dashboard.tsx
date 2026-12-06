'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRightIcon } from 'lucide-react';
import { AreaChart } from '@/components/charts/area-chart';
import { BarChart } from '@/components/charts/bar-chart';
import { Sparkline } from '@/components/charts/sparkline';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { SegmentedControl, SegmentedControlItem } from '@/components/ui/segmented-control';
import { Stat } from '@/components/ui/stat';
import { INCIDENTS_PER_WEEK, RESPONSE_24H, RESPONSE_7D, STATUS_LABEL, STATUS_TONE, formatAgo, formatMs } from '../_nightjar/data';
import { PageHeader } from './page-header';
import { useStore } from './store';

const UPTIME_TREND = [99.94, 99.97, 99.99, 99.96, 99.98, 99.99, 100, 99.97, 99.95, 99.98, 99.99, 99.97, 99.96, 99.98];

export function Dashboard() {
  const { monitors, incidents, open } = useStore();
  const [range, setRange] = useState<'24h' | '7d'>('24h');
  const attention = monitors.filter((m) => m.status !== 'up');
  const down = monitors.filter((m) => m.status === 'down').length;
  const slow = monitors.filter((m) => m.status === 'slow').length;
  const openIncidents = incidents.filter((i) => i.state !== 'Resolved');
  const p95 = RESPONSE_24H.map((d) => d.p95);

  return (
    <>
      <PageHeader
        title="Dashboard"
        description={
          down + slow === 0 ? (
            <Badge tone="good" dot>
              All {monitors.length} monitors up
            </Badge>
          ) : (
            <span className="flex flex-wrap items-center gap-2">
              {down > 0 && (
                <Badge tone="bad" dot>
                  {down} down
                </Badge>
              )}
              {slow > 0 && (
                <Badge tone="warn" dot>
                  {slow} slow
                </Badge>
              )}
              <span>of {monitors.length} monitors</span>
            </span>
          )
        }
      />

      <Card className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        <Stat
          label="Uptime, 30 days"
          value="99.97%"
          delta={{ value: '0.02 pts', direction: 'up', good: true, label: 'vs last month' }}
        >
          <Sparkline data={UPTIME_TREND} label="Daily uptime over the last 14 days, between 99.94% and 100%." />
        </Stat>
        <Stat
          label="p95 response, 24 hours"
          value={formatMs(p95[p95.length - 1]!)}
          delta={{ value: '6%', direction: 'down', good: true, label: 'faster than yesterday' }}
        >
          <Sparkline data={p95} label="p95 response time across all monitors over the last 24 hours, with a spike at 14:00." />
        </Stat>
        <Stat label="Checks today" value="41,472" delta={{ value: '38', direction: 'up', good: false, label: 'failed' }} />
        <Stat label="Open incidents" value={String(openIncidents.length)}>
          <p className="text-caption text-ink-2">
            {openIncidents.length
              ? `Oldest started ${openIncidents[openIncidents.length - 1]!.started.toLowerCase()}`
              : 'None open right now.'}
          </p>
        </Stat>
      </Card>

      <div className="grid gap-3 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <Card className="min-w-0">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <CardHeader>
              <CardTitle as="h2" className="text-body">
                Response time, all monitors
              </CardTitle>
              <CardDescription>p95 and median, in milliseconds</CardDescription>
            </CardHeader>
            <SegmentedControl aria-label="Time range" value={range} onValueChange={(v) => setRange(v as '24h' | '7d')}>
              <SegmentedControlItem value="24h">24 hours</SegmentedControlItem>
              <SegmentedControlItem value="7d">7 days</SegmentedControlItem>
            </SegmentedControl>
          </div>
          <AreaChart
            key={range}
            title={`Response time, last ${range === '24h' ? '24 hours' : '7 days'}`}
            data={range === '24h' ? RESPONSE_24H : RESPONSE_7D}
            series={[
              { key: 'p95', name: 'p95' },
              { key: 'p50', name: 'Median' },
            ]}
            formatValue={(v) => `${v} ms`}
          />
        </Card>
        <Card className="min-w-0">
          <CardHeader>
            <CardTitle as="h2" className="text-body">
              Incidents per week
            </CardTitle>
            <CardDescription>Last 12 weeks</CardDescription>
          </CardHeader>
          <BarChart title="Incidents per week, last 12 weeks" valueName="Incidents" data={INCIDENTS_PER_WEEK} height={220} />
        </Card>
      </div>

      <div className="grid gap-3 xl:grid-cols-2">
        <Card className="min-w-0 gap-3">
          <div className="flex items-center justify-between gap-3">
            <CardTitle as="h2" className="text-body">
              Needs attention
            </CardTitle>
            <Button variant="ghost" size="sm" render={<Link href="/templates/app/monitors" />} nativeButton={false}>
              All monitors
              <ArrowRightIcon />
            </Button>
          </div>
          <ul className="flex flex-col">
            {attention.map((m) => (
              <li key={m.id} className="border-t border-line first:border-t-0">
                <button
                  type="button"
                  onClick={() => open(m.id)}
                  className="flex w-full cursor-pointer items-center gap-3 rounded-[0.625rem] px-2 py-3 text-left hover:bg-white/4 focus-ring"
                >
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span className="truncate text-small font-medium text-ink">{m.name}</span>
                    <span className="truncate text-caption text-ink-2">
                      {m.status === 'paused' ? 'Paused 2 days ago' : `Checked ${formatAgo(m.lastChecked)}`}
                    </span>
                  </span>
                  <span className="readout hidden text-small text-ink-2 sm:inline">{m.p95 ? formatMs(m.p95) : '-'}</span>
                  <Badge tone={STATUS_TONE[m.status]} dot className="w-20">
                    {STATUS_LABEL[m.status]}
                  </Badge>
                </button>
              </li>
            ))}
          </ul>
        </Card>
        <Card className="min-w-0 gap-3">
          <div className="flex items-center justify-between gap-3">
            <CardTitle as="h2" className="text-body">
              Recent incidents
            </CardTitle>
            <Button variant="ghost" size="sm" render={<Link href="/templates/app/incidents" />} nativeButton={false}>
              All incidents
              <ArrowRightIcon />
            </Button>
          </div>
          <ul className="flex flex-col">
            {incidents.slice(0, 4).map((i) => (
              <li key={i.id} className="flex items-center gap-3 border-t border-line px-2 py-3 first:border-t-0">
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="truncate text-small font-medium text-ink">{i.title}</span>
                  <span className="truncate text-caption text-ink-2">
                    {i.monitor}, {i.started.toLowerCase().startsWith('today') ? i.started.toLowerCase() : i.started}
                  </span>
                </span>
                <Badge tone={i.state === 'Resolved' ? 'neutral' : i.state === 'Monitoring' ? 'warn' : 'bad'} dot className="w-28">
                  {i.state}
                </Badge>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </>
  );
}
