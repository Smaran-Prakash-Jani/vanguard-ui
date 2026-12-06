import type { Metadata } from 'next';
import { Onboarding } from './onboarding';

export const metadata: Metadata = {
  title: { absolute: 'Set up your workspace · Nightjar' },
  description: 'A three-step onboarding template from Vanguard OS.',
};

export default function OnboardingPage() {
  return <Onboarding />;
}
