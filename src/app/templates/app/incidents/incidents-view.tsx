'use client';

import { CheckIcon, PartyPopperIcon } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { EmptyState } from '@/components/ui/empty-state';
import { Tabs, TabsList, TabsPanel, TabsTab } from '@/components/ui/tabs';
import { useToast } from '@/components/ui/toast';
import type { Incident } from '../../_nightjar/data';
import { PageHeader } from '../page-header';
import { useStore } from '../store';

const tone = (s: Incident['state']) => (s === 'Resolved' ? 'neutral' : s === 'Monitoring' ? 'warn' : 'bad');

function IncidentList({ items, onResolve }: { items: Incident[]; onResolve?: (i: Incident) => void }) {
  return (
    <ul className="flex flex-col">
      {items.map((i) => (
        <li key={i.id} className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line px-1 py-4 first:border-t-0">
          <div className="flex min-w-0 flex-1 basis-72 flex-col gap-0.5">
            <span className="text-small font-medium text-ink">
              <span className="readout text-ink-2">#{i.id}</span> {i.title}
            </span>
            <span className="text-caption text-ink-2">
              {i.monitor}. Started {i.started}, {i.duration}. {i.updates} updates.
            </span>
          </div>
          <Badge tone={tone(i.state)} dot>
            {i.state}
          </Badge>
          {onResolve && (
            <Button size="sm" onClick={() => onResolve(i)}>
              <CheckIcon />
              Resolve
            </Button>
          )}
        </li>
      ))}
    </ul>
  );
}

export function IncidentsView() {
  const { incidents, resolve } = useStore();
  const toast = useToast();
  const open = incidents.filter((i) => i.state !== 'Resolved');
  const resolved = incidents.filter((i) => i.state === 'Resolved');
  return (
    <>
      <PageHeader title="Incidents" description="Created automatically when two regions agree a monitor is down or slow." />
      <Card className="min-w-0 p-3 sm:p-5">
        <Tabs defaultValue="open" className="flex flex-col gap-4">
          <TabsList className="w-fit">
            <TabsTab value="open">
              Open <span className="readout text-ink-2">{open.length}</span>
            </TabsTab>
            <TabsTab value="resolved">
              Resolved <span className="readout text-ink-2">{resolved.length}</span>
            </TabsTab>
          </TabsList>
          <TabsPanel value="open">
            {open.length ? (
              <IncidentList
                items={open}
                onResolve={(i) => {
                  resolve(i.id);
                  toast.add({
                    title: `Incident #${i.id} resolved`,
                    description: 'Subscribers to your status page were told.',
                    type: 'success',
                  });
                }}
              />
            ) : (
              <EmptyState
                icon={<PartyPopperIcon />}
                title="No open incidents"
                description="Everything is up. New incidents appear here the moment two regions agree something is wrong."
              />
            )}
          </TabsPanel>
          <TabsPanel value="resolved">
            <IncidentList items={resolved} />
          </TabsPanel>
        </Tabs>
      </Card>
    </>
  );
}
