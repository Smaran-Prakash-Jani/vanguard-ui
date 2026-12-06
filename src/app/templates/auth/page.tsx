import type { Metadata } from 'next';
import { SignInForm } from './sign-in-form';

export const metadata: Metadata = {
  title: { absolute: 'Sign in · Nightjar' },
  description: 'A sign-in template from Vanguard OS.',
};

export default function SignInPage() {
  return <SignInForm />;
}
