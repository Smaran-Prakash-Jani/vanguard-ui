'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Form } from '@base-ui/react/form';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Field, FieldDescription, FieldError, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Step, Steps } from '@/components/ui/steps';
import { Textarea } from '@/components/ui/textarea';
import { REGIONS } from '../../_nightjar/data';
import { EMAIL_RE } from '../auth-card';

const STEPS = [
  { title: 'Workspace', description: 'Usually your company' },
  { title: 'First monitor', description: 'Something to watch' },
  { title: 'Your team', description: 'Who gets alerts' },
];

const INTERVALS = [
  { value: '30', label: 'Every 30 seconds' },
  { value: '60', label: 'Every minute' },
  { value: '300', label: 'Every 5 minutes' },
];

const ROLES = [
  { label: 'Member: gets alerts, can acknowledge', value: 'member' },
  { label: 'Admin: can also change monitors and billing', value: 'admin' },
];

const slugify = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/[\s_]+/g, '-')
    .slice(0, 32);

export function Onboarding() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [workspace, setWorkspace] = useState('');
  const [regions, setRegions] = useState<string[]>(['Frankfurt', 'Virginia', 'Singapore']);
  const [regionError, setRegionError] = useState(false);
  const [finishing, setFinishing] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const first = useRef(true);

  // Move focus to the new step's heading, so keyboard and screen reader users know the page changed.
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    heading.current?.focus();
  }, [step]);

  const next = () => setStep((s) => Math.min(STEPS.length - 1, s + 1));
  const back = () => setStep((s) => Math.max(0, s - 1));
  const finish = () => {
    setFinishing(true);
    setTimeout(() => router.push('/templates/app'), 700);
  };

  return (
    <div className="flex w-full max-w-xl flex-col gap-6">
      <Steps aria-label="Setup progress">
        {STEPS.map((s, i) => (
          <Step
            key={s.title}
            index={i + 1}
            title={s.title}
            description={s.description}
            state={i < step ? 'complete' : i === step ? 'current' : 'upcoming'}
          />
        ))}
      </Steps>
      <Card depth={2} shape="overlay" className="gap-6 p-6 sm:p-8">
        <div className="flex flex-col gap-1.5">
          <p className="readout text-caption text-ink-2">
            Step {step + 1} of {STEPS.length}
          </p>
          <h1 ref={heading} tabIndex={-1} className="text-title-3 font-semibold text-ink outline-none">
            {step === 0
              ? 'What should we call your workspace?'
              : step === 1
                ? 'What should Nightjar watch first?'
                : 'Who should hear about outages?'}
          </h1>
        </div>

        {step === 0 && (
          <Form className="flex flex-col gap-5" onFormSubmit={next}>
            <Field name="workspace" validate={(v) => (String(v ?? '').trim().length >= 2 ? null : 'Use at least 2 characters.')}>
              <FieldLabel>Workspace name</FieldLabel>
              <Input value={workspace} onValueChange={setWorkspace} placeholder="Acme" autoFocus />
              <FieldDescription>
                Your status page will be at{' '}
                <span className="readout text-ink">status.nightjar.example/{slugify(workspace) || 'acme'}</span>
              </FieldDescription>
              <FieldError />
            </Field>
            <div className="flex justify-end">
              <Button type="submit" variant="primary">
                Continue
              </Button>
            </div>
          </Form>
        )}

        {step === 1 && (
          <Form
            className="flex flex-col gap-5"
            onFormSubmit={() => {
              if (regions.length < 2) return setRegionError(true);
              next();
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
              <Input type="url" placeholder="https://api.acme.example/health" />
              <FieldDescription>We send a GET request and expect a 2xx response within 10 seconds.</FieldDescription>
              <FieldError />
            </Field>
            <div className="flex flex-col gap-2">
              <span id="interval" className="text-small font-medium text-ink">
                How often
              </span>
              <RadioGroup aria-labelledby="interval" name="interval" defaultValue="60" className="gap-2 sm:flex-row sm:gap-5">
                {INTERVALS.map((i) => (
                  <label key={i.value} className="flex items-center gap-2.5 text-small text-ink">
                    <RadioGroupItem value={i.value} />
                    {i.label}
                  </label>
                ))}
              </RadioGroup>
            </div>
            <fieldset className="flex flex-col gap-2" aria-describedby="regions-hint">
              <legend className="pb-2 text-small font-medium text-ink">Check from</legend>
              <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 sm:grid-cols-3">
                {REGIONS.map((r) => (
                  <label key={r} className="flex items-center gap-2.5 text-small text-ink">
                    <Checkbox
                      checked={regions.includes(r)}
                      onCheckedChange={(c) => {
                        setRegionError(false);
                        setRegions((prev) => (c ? [...prev, r] : prev.filter((x) => x !== r)));
                      }}
                    />
                    {r}
                  </label>
                ))}
              </div>
              <p
                id="regions-hint"
                role={regionError ? 'alert' : undefined}
                className={regionError ? 'pt-1 text-small text-bad' : 'pt-1 text-small text-ink-2'}
              >
                {regionError
                  ? 'Pick at least two regions.'
                  : 'Pick at least two. A monitor is only marked down when two regions agree.'}
              </p>
            </fieldset>
            <div className="flex justify-between gap-3">
              <Button variant="ghost" onClick={back}>
                Back
              </Button>
              <Button type="submit" variant="primary">
                Continue
              </Button>
            </div>
          </Form>
        )}

        {step === 2 && (
          <Form className="flex flex-col gap-5" onFormSubmit={finish}>
            <Field
              name="emails"
              validate={(v) => {
                const list = String(v ?? '')
                  .split(/[\s,]+/)
                  .filter(Boolean);
                const bad = list.filter((e) => !EMAIL_RE.test(e));
                return bad.length ? `Check ${bad.length === 1 ? 'this address' : 'these addresses'}: ${bad.join(', ')}` : null;
              }}
            >
              <FieldLabel>Email addresses</FieldLabel>
              <Textarea rows={3} placeholder="kofi@acme.example, mei@acme.example" />
              <FieldDescription>Separate them with commas or new lines. You can invite more later.</FieldDescription>
              <FieldError />
            </Field>
            <Field>
              <FieldLabel nativeLabel={false} render={<div />}>
                They join as
              </FieldLabel>
              <Select items={ROLES} defaultValue="member" name="role">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {ROLES.map((r) => (
                    <SelectItem key={r.value} value={r.value}>
                      {r.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
            <div className="flex flex-wrap justify-between gap-3">
              <Button variant="ghost" onClick={back}>
                Back
              </Button>
              <div className="flex gap-3">
                <Button variant="ghost" onClick={finish}>
                  Skip for now
                </Button>
                <Button type="submit" variant="primary" disabled={finishing} focusableWhenDisabled>
                  {finishing ? 'Opening your dashboard…' : 'Send invites and finish'}
                </Button>
              </div>
            </div>
          </Form>
        )}
      </Card>
    </div>
  );
}
