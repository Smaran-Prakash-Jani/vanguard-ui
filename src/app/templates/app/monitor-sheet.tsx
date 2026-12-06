'use client';

import { PauseIcon, PlayIcon, RotateCwIcon } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Stat } from '@/components/ui/stat';
import { useToast } from '@/components/ui/toast';
import { Sparkline } from '@/components/charts/sparkline';
import { STATUS_LABEL, STATUS_TONE, formatAgo, formatInterval, formatMs } from '../_nightjar/data';
import { useStore } from './store';

export function MonitorSheet() {
  const { monitors, openId, open, setPaused } = useStore();
  const toast = useToast();
  const m = monitors.find((x) => x.id === openId);
  return (
    <Sheet open={!!m} onOpenChange={(o) => !o && open(null)}>
      <SheetContent className="overflow-y-auto">
        {m && (
          <>
            <SheetHeader>
              <SheetTitle>{m.name}</SheetTitle>
              <SheetDescription className="flex flex-wrap items-center gap-2">
                <Badge tone={STATUS_TONE[m.status]} dot>
                  {STATUS_LABEL[m.status]}
                </Badge>
                <span className="break-all">{m.url}</span>
              </SheetDescription>
            </SheetHeader>
            <div className="grid grid-cols-2 gap-6 rounded-panel bg-surface-2 p-5 shadow-[inset_0_1px_0_rgb(255_255_255/0.06)]">
              <Stat label="Uptime, 30 days" value={`${m.uptime}%`} />
              <Stat label="p95 response" value={m.p95 ? formatMs(m.p95) : '-'} />
              {m.trend.some(Boolean) && (
                <div className="col-span-2">
                  <Sparkline data={m.trend} label={`${m.name} p95 response time over the last 24 hours`} />
                  <p className="mt-1 text-caption text-ink-2">p95 response, last 24 hours</p>
                </div>
              )}
            </div>
            <dl className="flex flex-col">
              {[
                ['Check', `${m.type}, every ${formatInterval(m.interval)}`],
                ['Regions', m.regions.join(', ')],
                ['Team', m.team],
                ['Last checked', m.status === 'paused' ? 'Paused' : formatAgo(m.lastChecked)],
              ].map(([k, v]) => (
                <div key={k} className="grid grid-cols-[7rem_minmax(0,1fr)] gap-3 border-t border-line py-3 text-small">
                  <dt className="text-ink-2">{k}</dt>
                  <dd className="text-ink">{v}</dd>
                </div>
              ))}
            </dl>
            <SheetFooter className="mt-auto">
              <Button
                onClick={() => {
                  const paused = m.status !== 'paused';
                  setPaused([m.id], paused);
                  toast.add({ title: paused ? 'Monitor paused' : 'Monitor resumed', description: m.name, type: 'success' });
                }}
              >
                {m.status === 'paused' ? <PlayIcon /> : <PauseIcon />}
                {m.status === 'paused' ? 'Resume' : 'Pause'}
              </Button>
              <Button
                variant="primary"
                disabled={m.status === 'paused'}
                onClick={() =>
                  toast.add({
                    title: 'Checked just now',
                    description: `${m.name} responded from ${m.regions.length} regions.`,
                    type: 'success',
                  })
                }
              >
                <RotateCwIcon />
                Check now
              </Button>
            </SheetFooter>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
