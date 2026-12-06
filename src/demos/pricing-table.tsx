import { PricingTable } from '@/components/blocks/pricing-table';

export default function PricingTableDemo() {
  return (
    <div className="w-full px-4 py-12 sm:px-6">
      <PricingTable
        yearlyNote="2 months free"
        plans={[
          {
            name: 'Free',
            description: 'For side projects and trying it out.',
            price: { monthly: 0, yearly: 0 },
            features: ['10 monitors', 'Checks every 3 minutes', 'Email alerts', '1 status page'],
            cta: { label: 'Start free', href: '#' },
          },
          {
            name: 'Team',
            description: 'For products with customers who notice.',
            price: { monthly: 29, yearly: 24 },
            features: [
              '100 monitors',
              'Checks every 30 seconds',
              'Slack, SMS and phone alerts',
              'On-call rotations',
              'Custom domain status page',
            ],
            cta: { label: 'Start a 14-day trial', href: '#' },
            featured: 'Most teams pick this',
          },
          {
            name: 'Scale',
            description: 'For many teams, many services.',
            price: { monthly: null, yearly: null },
            features: ['Unlimited monitors', 'Single sign-on', 'Audit log', 'A named engineer for support'],
            cta: { label: 'Talk to us', href: '#' },
          },
        ]}
      />
    </div>
  );
}
