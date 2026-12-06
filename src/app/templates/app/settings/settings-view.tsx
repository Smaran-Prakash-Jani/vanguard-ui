'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { UserPlusIcon } from 'lucide-react';
import { SettingsSection } from '@/components/blocks/settings-section';
import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Avatar } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Field, FieldDescription, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/components/ui/toast';
import { MEMBERS } from '../../_nightjar/data';
import { PageHeader } from '../page-header';

const ROLES = ['Owner', 'Admin', 'Member'].map((r) => ({ label: r, value: r }));
const CHANNELS = [
  { name: 'Email', note: 'ana@acme.example', on: true },
  { name: 'Slack', note: '#incidents in Acme', on: true },
  { name: 'SMS', note: '+1 555 0134', on: false },
  { name: 'Phone call', note: 'After 5 minutes without an acknowledgement', on: true },
];

export function SettingsView() {
  const toast = useToast();
  const router = useRouter();
  const [name, setName] = useState('Acme');
  const [failures, setFailures] = useState(3);
  const [confirmName, setConfirmName] = useState('');
  const saved = (what: string) => toast.add({ title: `${what} saved`, type: 'success' });

  return (
    <>
      <PageHeader title="Settings" description="Workspace, alerts and members." />
      <div className="flex flex-col gap-10 pb-10">
        <SettingsSection
          title="Workspace"
          description="How your workspace appears to your team and on your status page."
          footer={
            <Button variant="primary" onClick={() => saved('Workspace')}>
              Save workspace
            </Button>
          }
        >
          <Field>
            <FieldLabel>Workspace name</FieldLabel>
            <Input value={name} onValueChange={setName} />
          </Field>
          <Field>
            <FieldLabel>Status page address</FieldLabel>
            <Input defaultValue="status.acme.example" />
            <FieldDescription>
              Add a CNAME record pointing to status.nightjar.example. We’ll handle the certificate.
            </FieldDescription>
          </Field>
        </SettingsSection>

        <SettingsSection
          title="Alerts"
          description="Where alerts go, and how sure we should be before sending one."
          footer={
            <Button variant="primary" onClick={() => saved('Alert settings')}>
              Save alerts
            </Button>
          }
        >
          <div className="flex flex-col">
            {CHANNELS.map((c) => (
              <label
                key={c.name}
                className="flex items-center justify-between gap-4 border-t border-line py-3 first:border-t-0 first:pt-0"
              >
                <span className="flex flex-col">
                  <span className="text-small font-medium text-ink">{c.name}</span>
                  <span className="text-caption text-ink-2">{c.note}</span>
                </span>
                <Switch defaultChecked={c.on} />
              </label>
            ))}
          </div>
          <div className="flex flex-col gap-3 border-t border-line pt-5">
            <div className="flex items-baseline justify-between gap-4">
              <span id="failures" className="text-small font-medium text-ink">
                Alert after
              </span>
              <span className="readout text-small text-ink-2">
                {failures} failed {failures === 1 ? 'check' : 'checks'} in a row
              </span>
            </div>
            <Slider
              aria-labelledby="failures"
              min={1}
              max={10}
              value={failures}
              onValueChange={(v) => setFailures(v as number)}
            />
            <p className="text-caption text-ink-2">
              Applies to new monitors. Higher numbers mean fewer false alarms and slower alerts.
            </p>
          </div>
        </SettingsSection>

        <SettingsSection
          title="Members"
          description="Everyone here can acknowledge alerts. Admins can also change monitors and billing."
          footer={
            <Button
              onClick={() => toast.add({ title: 'Invite link copied', description: 'It works for 7 days.', type: 'success' })}
            >
              <UserPlusIcon />
              Invite people
            </Button>
          }
        >
          <ul className="flex flex-col">
            {MEMBERS.map((m) => (
              <li
                key={m.email}
                className="flex flex-wrap items-center gap-3 border-t border-line py-3 first:border-t-0 first:pt-0"
              >
                <Avatar name={m.name} />
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="truncate text-small font-medium text-ink">{m.name}</span>
                  <span className="truncate text-caption text-ink-2">{m.email}</span>
                </span>
                <Select
                  items={ROLES}
                  defaultValue={m.role}
                  disabled={m.role === 'Owner'}
                  onValueChange={(v) => toast.add({ title: `${m.name} is now ${String(v).toLowerCase()}`, type: 'success' })}
                >
                  <SelectTrigger aria-label={`Role for ${m.name}`} className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {ROLES.filter((r) => r.value !== 'Owner').map((r) => (
                      <SelectItem key={r.value} value={r.value}>
                        {r.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </li>
            ))}
          </ul>
        </SettingsSection>

        <SettingsSection
          tone="danger"
          title="Delete workspace"
          description="Deletes every monitor, incident and status page in this workspace. This can’t be undone."
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-small text-ink-2">24 monitors and 90 days of history will be deleted.</p>
            <AlertDialog onOpenChange={() => setConfirmName('')}>
              <AlertDialogTrigger render={<Button variant="danger" />}>Delete workspace</AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Delete {name}?</AlertDialogTitle>
                  <AlertDialogDescription>
                    Monitoring stops right away, your status page goes offline and everyone in the workspace loses access. Type
                    the workspace name to confirm.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <Field>
                  <FieldLabel>Workspace name</FieldLabel>
                  <Input value={confirmName} onValueChange={setConfirmName} placeholder={name} autoComplete="off" />
                </Field>
                <AlertDialogFooter>
                  <AlertDialogClose render={<Button variant="ghost" />}>Keep workspace</AlertDialogClose>
                  <Button
                    variant="danger"
                    disabled={confirmName !== name}
                    focusableWhenDisabled
                    onClick={() => router.push('/templates/auth/onboarding')}
                  >
                    Delete workspace
                  </Button>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </SettingsSection>
      </div>
    </>
  );
}
