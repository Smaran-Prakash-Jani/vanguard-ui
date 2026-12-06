'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Field } from '@/components/ui/field';
import { OTPInput } from '@/components/ui/otp-input';
import { AuthCard, linkClass } from '../auth-card';

const noop = () => () => {};
const readEmail = () => {
  try {
    return sessionStorage.getItem('nightjar-email');
  } catch {
    return null;
  }
};

export function VerifyForm() {
  const router = useRouter();
  const email = useSyncExternalStore(noop, readEmail, () => null);
  const [code, setCode] = useState('');
  const [state, setState] = useState<'idle' | 'checking' | 'wrong'>('idle');
  const [cooldown, setCooldown] = useState(30);

  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  const check = (value: string) => {
    setState('checking');
    setTimeout(() => {
      if (value === '000000') setState('wrong');
      else router.push('/templates/auth/onboarding');
    }, 700);
  };

  return (
    <AuthCard
      title="Check your email"
      description={
        <>
          We sent a 6-digit code to <span className="text-ink">{email ?? 'your email address'}</span>. It expires in 10 minutes.
        </>
      }
      footer={
        <Link href="/templates/auth/sign-up" className={linkClass}>
          Use a different email
        </Link>
      }
    >
      <Field invalid={state === 'wrong'} className="items-center gap-3">
        <label htmlFor="code" className="sr-only">
          Verification code
        </label>
        <OTPInput
          id="code"
          length={6}
          groupAfter={3}
          value={code}
          onValueChange={(v) => {
            setCode(v);
            if (state === 'wrong') setState('idle');
          }}
          onValueComplete={check}
          aria-describedby="code-status"
        />
        <p id="code-status" aria-live="polite" className={state === 'wrong' ? 'text-small text-bad' : 'text-small text-ink-2'}>
          {state === 'checking'
            ? 'Checking the code…'
            : state === 'wrong'
              ? 'That code doesn’t match. Check the latest email, or send a new code.'
              : 'Paste the code or type it in.'}
        </p>
      </Field>
      <Button
        className="w-full"
        disabled={cooldown > 0}
        focusableWhenDisabled
        onClick={() => {
          setCooldown(30);
          setCode('');
          setState('idle');
        }}
      >
        {cooldown > 0 ? (
          <>
            Send a new code in <span className="readout">{cooldown}s</span>
          </>
        ) : (
          'Send a new code'
        )}
      </Button>
      <p className="text-caption text-ink-2">This is a template: any 6 digits work, except 000000, which shows the error.</p>
    </AuthCard>
  );
}
