'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Form } from '@base-ui/react/form';
import { CheckIcon, CircleIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Field, FieldError, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { AuthCard, Divider, EMAIL_RE, GitHubIcon, linkClass } from '../auth-card';

const RULES = [
  { label: '8 or more characters', test: (p: string) => p.length >= 8 },
  { label: 'A number or a symbol', test: (p: string) => /[\d\W_]/.test(p) },
];

export function SignUpForm() {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [pending, setPending] = useState(false);
  return (
    <AuthCard
      title="Create your account"
      description="Free for 10 monitors. No card needed."
      footer={
        <>
          Already have an account?{' '}
          <Link href="/templates/auth" className={linkClass}>
            Sign in
          </Link>
        </>
      }
    >
      <Button className="w-full" onClick={() => router.push('/templates/auth/onboarding')}>
        <GitHubIcon />
        Sign up with GitHub
      </Button>
      <Divider>or with email</Divider>
      <Form
        className="flex flex-col gap-4"
        onFormSubmit={(values) => {
          setPending(true);
          try {
            sessionStorage.setItem('nightjar-email', String(values.email));
          } catch {}
          setTimeout(() => router.push('/templates/auth/verify'), 500);
        }}
      >
        <Field
          name="name"
          validate={(v) => (String(v ?? '').trim() ? null : 'Enter your name, so your team knows who’s on call.')}
        >
          <FieldLabel>Your name</FieldLabel>
          <Input autoComplete="name" placeholder="Ana Ruiz" />
          <FieldError />
        </Field>
        <Field
          name="email"
          validate={(v) =>
            !v
              ? 'Enter your work email.'
              : EMAIL_RE.test(String(v))
                ? null
                : 'That doesn’t look like an email address. Check for typos.'
          }
        >
          <FieldLabel>Work email</FieldLabel>
          <Input type="email" autoComplete="email" placeholder="ana@acme.example" />
          <FieldError />
        </Field>
        <Field
          name="password"
          validate={(v) =>
            RULES.every((r) => r.test(String(v ?? ''))) ? null : 'Use at least 8 characters, including a number or a symbol.'
          }
        >
          <FieldLabel>Password</FieldLabel>
          <Input
            type="password"
            autoComplete="new-password"
            aria-describedby="password-rules"
            value={password}
            onValueChange={setPassword}
          />
          <ul id="password-rules" className="flex flex-col gap-1 pt-1 text-caption">
            {RULES.map((r) => {
              const ok = r.test(password);
              return (
                <li key={r.label} className={cn('flex items-center gap-2', ok ? 'text-ink' : 'text-ink-2')}>
                  {ok ? (
                    <CheckIcon aria-hidden className="size-3.5 text-good" />
                  ) : (
                    <CircleIcon aria-hidden className="size-3.5" />
                  )}
                  {r.label}
                  <span className="sr-only">{ok ? ', done' : ', not yet'}</span>
                </li>
              );
            })}
          </ul>
          <FieldError />
        </Field>
        <Field name="terms" validate={(v) => (v ? null : 'You need to accept the terms to create an account.')}>
          <label className="flex items-start gap-3 text-small text-ink-2">
            <Checkbox name="terms" className="mt-0.5" />
            <span>
              I agree to the{' '}
              <a href="#" className={linkClass}>
                terms
              </a>{' '}
              and the{' '}
              <a href="#" className={linkClass}>
                privacy policy
              </a>
              .
            </span>
          </label>
          <FieldError />
        </Field>
        <Button type="submit" variant="primary" className="mt-2 w-full" disabled={pending} focusableWhenDisabled>
          {pending ? 'Creating your account…' : 'Create account'}
        </Button>
      </Form>
    </AuthCard>
  );
}
