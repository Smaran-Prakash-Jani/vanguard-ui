import { BellRingIcon, GlobeIcon, LockIcon, MegaphoneIcon, TimerIcon, UsersIcon } from 'lucide-react';
import { FeatureGrid } from '@/components/blocks/feature-grid';

export default function FeatureGridDemo() {
  return (
    <FeatureGrid
      title="Everything that should wake you up, and nothing that shouldn’t."
      features={[
        {
          icon: <GlobeIcon />,
          title: 'Six regions, two must agree',
          description: 'A monitor is only down when two regions see it fail, so one bad route never pages you.',
        },
        {
          icon: <TimerIcon />,
          title: 'Checks every 30 seconds',
          description: 'HTTP, keyword, TCP and heartbeat checks, with response times kept for 90 days.',
        },
        {
          icon: <BellRingIcon />,
          title: 'Alerts that reach someone',
          description: 'Slack, email, SMS and phone calls, escalating until somebody acknowledges.',
        },
        {
          icon: <MegaphoneIcon />,
          title: 'A status page in a minute',
          description: 'Show customers what’s up and what’s being fixed, on your own domain.',
        },
        {
          icon: <LockIcon />,
          title: 'Certificate and domain expiry',
          description: 'Reminders 30, 14 and 3 days before a certificate or domain lapses.',
        },
        {
          icon: <UsersIcon />,
          title: 'On-call that’s fair',
          description: 'Rotations, overrides and handoff notes, so the same person isn’t up every night.',
        },
      ]}
    />
  );
}
