import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Hero } from '@/components/blocks/hero';

const CHECKS = [
  { name: 'Checkout API', region: 'Frankfurt', ms: '142 ms', tone: 'good' as const, state: 'Up' },
  { name: 'Marketing site', region: 'Virginia', ms: '318 ms', tone: 'good' as const, state: 'Up' },
  { name: 'Webhooks', region: 'Singapore', ms: '1.24 s', tone: 'warn' as const, state: 'Slow' },
];

export default function HeroDemo() {
  return (
    <Hero
      title="Know it’s down before your customers do."
      description="Nightjar checks your sites and APIs every minute from six regions, and tells the right person the moment something breaks."
      actions={
        <>
          <Button variant="primary" size="lg">
            Start monitoring
          </Button>
          <Button variant="ghost" size="lg">
            See a live status page
          </Button>
        </>
      }
      note="Free for 10 monitors. No card needed."
      aside={
        <Card depth={2} className="gap-0 p-2">
          {CHECKS.map((c) => (
            <div key={c.name} className="flex items-center gap-3 rounded-[0.625rem] px-4 py-3 odd:bg-white/3">
              <span className="flex flex-1 flex-col">
                <span className="text-small font-medium text-ink">{c.name}</span>
                <span className="text-caption text-ink-2">{c.region}</span>
              </span>
              <span className="readout text-small text-ink-2">{c.ms}</span>
              <Badge tone={c.tone} dot className="w-16">
                {c.state}
              </Badge>
            </div>
          ))}
        </Card>
      }
    />
  );
}
