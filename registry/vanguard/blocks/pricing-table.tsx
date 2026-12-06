'use client';

import { useState } from 'react';
import { CheckIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { glassVariants } from '@/components/ui/glass';
import { SegmentedControl, SegmentedControlItem } from '@/components/ui/segmented-control';

export interface Plan {
  name: string;
  description: string;
  /** Price per month in whole currency units; `null` for "talk to us". */
  price: { monthly: number | null; yearly: number | null };
  features: string[];
  cta: { label: string; href: string };
  /** The plan most people should pick. Gets deeper glass and a note. */
  featured?: string;
}

export interface PricingTableProps {
  plans: Plan[];
  currency?: string;
  /** e.g. "2 months free". Shown on the yearly option. */
  yearlyNote?: string;
  className?: string;
}

/** Plans side by side, with a monthly/yearly switch. Prices are readouts so they line up. */
export function PricingTable({ plans, currency = '$', yearlyNote, className }: PricingTableProps) {
  const [billing, setBilling] = useState<'monthly' | 'yearly'>('monthly');
  return (
    <div data-slot="pricing-table" className={cn('@container flex flex-col items-center gap-10', className)}>
      <SegmentedControl aria-label="Billing period" value={billing} onValueChange={(v) => setBilling(v as typeof billing)}>
        <SegmentedControlItem value="monthly">Monthly</SegmentedControlItem>
        <SegmentedControlItem value="yearly">
          Yearly{yearlyNote && <span className="text-caption text-gel">{yearlyNote}</span>}
        </SegmentedControlItem>
      </SegmentedControl>
      <ul className="mx-auto grid w-full max-w-md gap-4 @3xl:max-w-none @3xl:grid-cols-3">
        {plans.map((p) => {
          const price = p.price[billing];
          return (
            <li
              key={p.name}
              className={cn(
                glassVariants({ depth: p.featured ? 2 : 1 }),
                'flex flex-col gap-6 p-6',
                p.featured && 'shadow-[inset_0_1px_0_0_rgb(255_255_255/0.32),inset_0_0_0_1px_rgb(255_255_255/0.1)]',
              )}
            >
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-title-3 font-semibold text-ink">{p.name}</h3>
                  {p.featured && <Badge tone="gel">{p.featured}</Badge>}
                </div>
                <p className="text-small text-ink-2">{p.description}</p>
              </div>
              <p className="flex items-baseline gap-1.5">
                {price === null ? (
                  <span className="text-title-2 font-semibold text-ink">Let’s talk</span>
                ) : (
                  <>
                    <span className="readout text-title-1 font-semibold text-ink">
                      {currency}
                      {price}
                    </span>
                    <span className="text-small text-ink-2">
                      per month{billing === 'yearly' && price > 0 ? ', billed yearly' : ''}
                    </span>
                  </>
                )}
              </p>
              <Button
                variant={p.featured ? 'primary' : 'secondary'}
                render={<a href={p.cta.href} />}
                nativeButton={false}
                className="w-full"
              >
                {p.cta.label}
              </Button>
              <ul className="flex flex-col gap-2.5 text-small text-ink-2">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-2.5">
                    <CheckIcon aria-hidden className="mt-0.5 size-4 shrink-0 text-ink" />
                    {f}
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
