import type { Metadata } from 'next';
import { VerifyForm } from './verify-form';

export const metadata: Metadata = {
  title: { absolute: 'Check your email · Nightjar' },
  description: 'A verification code template from Vanguard OS.',
};

export default function VerifyPage() {
  return <VerifyForm />;
}
