import type { Metadata } from 'next';
import { AppFrame } from './app-frame';

export const metadata: Metadata = {
  title: { template: '%s · Nightjar', default: 'Nightjar' },
  description: 'A SaaS app template from Vanguard UI, for a fictional uptime monitoring product.',
};

export default function AppLayout({ children }: LayoutProps<'/templates/app'>) {
  return <AppFrame>{children}</AppFrame>;
}
