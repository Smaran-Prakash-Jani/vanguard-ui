'use client';

import { Form } from '@base-ui/react/form';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Field, FieldDescription, FieldError, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/components/ui/toast';
import { useStore } from './store';

const INTERVALS = [
  { label: 'Every 30 seconds', value: '30' },
  { label: 'Every minute', value: '60' },
  { label: 'Every 5 minutes', value: '300' },
];

export function NewMonitorDialog() {
  const { creating, setCreating, add } = useStore();
  const toast = useToast();
  return (
    <Dialog open={creating} onOpenChange={setCreating}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>New monitor</DialogTitle>
          <DialogDescription>
            We’ll check it from Frankfurt, Virginia and Singapore. You can change the regions later.
          </DialogDescription>
        </DialogHeader>
        <Form
          className="flex flex-col gap-5"
          onFormSubmit={(v) => {
            const url = String(v.url);
            add({ name: String(v.name || new URL(url).hostname), url, interval: Number(v.interval ?? 60) });
            setCreating(false);
            toast.add({ title: 'Monitor added', description: 'The first check runs in a few seconds.', type: 'success' });
          }}
        >
          <Field
            name="url"
            validate={(v) => {
              const s = String(v ?? '');
              if (!s) return 'Enter the address to check.';
              return /^https?:\/\/\S+\.\S+/.test(s)
                ? null
                : 'Start with http:// or https://, like https://api.acme.example/health.';
            }}
          >
            <FieldLabel>URL to check</FieldLabel>
            <Input type="url" placeholder="https://api.acme.example/health" autoFocus />
            <FieldError />
          </Field>
          <Field name="name">
            <FieldLabel>Name</FieldLabel>
            <Input placeholder="Checkout API" />
            <FieldDescription>Optional. We’ll use the address if you leave it empty.</FieldDescription>
          </Field>
          <Field name="interval">
            <FieldLabel nativeLabel={false} render={<div />}>
              How often
            </FieldLabel>
            <Select items={INTERVALS} defaultValue="60" name="interval">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {INTERVALS.map((i) => (
                  <SelectItem key={i.value} value={i.value}>
                    {i.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
          <DialogFooter>
            <DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose>
            <Button type="submit" variant="primary">
              Add monitor
            </Button>
          </DialogFooter>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
