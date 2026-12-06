'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Form } from '@base-ui/react/form';
import { Button } from '@/components/ui/button';
import { Field, FieldError, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { AuthCard, Divider, EMAIL_RE, GitHubIcon, linkClass } from './auth-card';

export function SignInForm() {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  return (
    <AuthCard
      title="Sign in to Nightjar"
      description="Welcome back. Your monitors kept watching while you were away."
      footer={
        <>
          New to Nightjar?{' '}
          <Link href="/templates/auth/sign-up" className={linkClass}>
            Create an account
          </Link>
        </>
      }
    >
      <Button className="w-full" onClick={() => router.push('/templates/app')}>
        <GitHubIcon />
        Continue with GitHub
      </Button>
      <Divider>or with email</Divider>
      <Form
        className="flex flex-col gap-4"
        onFormSubmit={() => {
          setPending(true);
          setTimeout(() => router.push('/templates/app'), 600);
        }}
      >
        <Field
          name="email"
          validate={(v) =>
            !v
              ? 'Enter your email address.'
              : EMAIL_RE.test(String(v))
                ? null
                : 'That doesn’t look like an email address. Check for typos.'
          }
        >
          <FieldLabel>Email</FieldLabel>
          <Input type="email" autoComplete="email" placeholder="ana@acme.example" />
          <FieldError />
        </Field>
        <Field name="password" validate={(v) => (String(v ?? '').length >= 8 ? null : 'Passwords are at least 8 characters.')}>
          <div className="flex items-baseline justify-between">
            <FieldLabel>Password</FieldLabel>
            <Link href="/templates/auth/verify" className="rounded-[0.25rem] text-caption text-ink-2 hover:text-ink focus-ring">
              Forgot password?
            </Link>
          </div>
          <Input type="password" autoComplete="current-password" />
          <FieldError />
        </Field>
        <Button type="submit" variant="primary" className="mt-2 w-full" disabled={pending} focusableWhenDisabled>
          {pending ? 'Signing in…' : 'Sign in'}
        </Button>
      </Form>
      <p className="text-caption text-ink-2">
        This is a template: any email and an 8-character password will sign you in to the demo app.
      </p>
    </AuthCard>
  );
}
