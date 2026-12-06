import type { Metadata } from 'next';
import { SignUpForm } from './sign-up-form';

export const metadata: Metadata = {
  title: { absolute: 'Create an account · Nightjar' },
  description: 'A sign-up template from Vanguard UI.',
};

export default function SignUpPage() {
  return <SignUpForm />;
}
