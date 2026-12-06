'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Field, FieldDescription, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsList, TabsPanel, TabsTab } from '@/components/ui/tabs';

export function DialogDemo() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="secondary" />}>Open a dialog</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Pause all checks?</DialogTitle>
          <DialogDescription>
            Nothing will be checked and nobody will be alerted until you resume. Your history is kept.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose render={<Button variant="ghost" />}>Keep checking</DialogClose>
          <DialogClose render={<Button variant="primary" />}>Pause checks</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

const SERVICES = {
  day: [
    { name: 'API', uptime: '100%', p95: '142 ms', state: 'good' as const },
    { name: 'Web app', uptime: '100%', p95: '318 ms', state: 'good' as const },
    { name: 'Webhooks', uptime: '99.31%', p95: '1.24 s', state: 'warn' as const },
  ],
  week: [
    { name: 'API', uptime: '99.99%', p95: '151 ms', state: 'good' as const },
    { name: 'Web app', uptime: '99.97%', p95: '305 ms', state: 'good' as const },
    { name: 'Webhooks', uptime: '99.82%', p95: '890 ms', state: 'warn' as const },
  ],
};

function ServiceRows({ rows }: { rows: (typeof SERVICES)['day'] }) {
  return (
    <ul className="flex flex-col">
      {rows.map((s) => (
        <li key={s.name} className="flex items-center gap-3 border-t border-line py-3 first:border-t-0 first:pt-0">
          <span className="flex-1 text-small text-ink">{s.name}</span>
          <span className="readout hidden w-16 text-right text-small text-ink-2 sm:inline">{s.p95}</span>
          <span className="readout w-14 text-right text-small text-ink">{s.uptime}</span>
          <Badge tone={s.state} dot className="justify-center sm:w-24">
            {s.state === 'good' ? 'Operational' : 'Slow'}
          </Badge>
        </li>
      ))}
    </ul>
  );
}

export function Composition() {
  return (
    <div className="grid w-full max-w-4xl items-start gap-5 md:grid-cols-[minmax(0,20rem)_minmax(0,1fr)]">
      <Card className="min-w-0">
        <CardHeader>
          <CardTitle>Sign in</CardTitle>
          <CardDescription>Use the email address you signed up with.</CardDescription>
        </CardHeader>
        <CardContent>
          <Field>
            <FieldLabel>Email</FieldLabel>
            <Input type="email" placeholder="you@company.com" autoComplete="off" />
          </Field>
          <Field>
            <FieldLabel>Password</FieldLabel>
            <Input type="password" defaultValue="correct horse" />
            <FieldDescription>At least 12 characters.</FieldDescription>
          </Field>
          <label className="flex items-center gap-3 text-small text-ink-2">
            <Switch defaultChecked />
            Keep me signed in on this device
          </label>
        </CardContent>
        <CardFooter className="flex-col items-stretch">
          <Button variant="primary">Sign in</Button>
          <Button variant="ghost">Create an account</Button>
        </CardFooter>
      </Card>
      <Card className="min-w-0">
        <CardHeader className="flex-row items-start justify-between gap-4">
          <div className="flex flex-col gap-1.5">
            <CardTitle>Services</CardTitle>
            <CardDescription>Checked every 30 seconds from 6 regions.</CardDescription>
          </div>
          <Badge tone="warn" dot>
            1 slow
          </Badge>
        </CardHeader>
        <Tabs defaultValue="day">
          <TabsList>
            <TabsTab value="day">24 hours</TabsTab>
            <TabsTab value="week">7 days</TabsTab>
          </TabsList>
          <TabsPanel value="day">
            <ServiceRows rows={SERVICES.day} />
          </TabsPanel>
          <TabsPanel value="week">
            <ServiceRows rows={SERVICES.week} />
          </TabsPanel>
        </Tabs>
        <div className="flex items-end justify-between gap-4 rounded-control bg-surface-1 p-4">
          <div className="flex flex-col gap-1">
            <span className="text-caption text-ink-2">Uptime, last 30 days</span>
            <span className="readout text-title-2 font-medium text-ink">99.982%</span>
          </div>
          <Button variant="secondary" size="sm">
            View incidents
          </Button>
        </div>
      </Card>
    </div>
  );
}
