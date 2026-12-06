import type { Metadata } from 'next';
import { Dashboard } from './dashboard';

export const metadata: Metadata = { title: { absolute: 'Dashboard · Nightjar' } };

export default function DashboardPage() {
  return <Dashboard />;
}
