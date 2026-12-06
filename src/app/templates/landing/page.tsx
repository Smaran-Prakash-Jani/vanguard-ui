import type { Metadata } from 'next';
import Link from 'next/link';
import { BellRingIcon, GlobeIcon, LockIcon, MegaphoneIcon, TimerIcon, UsersIcon } from 'lucide-react';
import { Backdrop } from '@/components/ui/backdrop';
import { Button } from '@/components/ui/button';
import { Navbar, NavbarActions, NavbarLink, NavbarLinks } from '@/components/ui/navbar';
import { CTA } from '@/components/blocks/cta';
import { FAQ } from '@/components/blocks/faq';
import { FeatureGrid } from '@/components/blocks/feature-grid';
import { Footer } from '@/components/blocks/footer';
import { Hero } from '@/components/blocks/hero';
import { PricingTable } from '@/components/blocks/pricing-table';
import { Testimonials } from '@/components/blocks/testimonials';
import { NightjarLogo } from '../_nightjar/logo';
import { TemplateBadge } from '../_nightjar/template-badge';
import { LivePanel } from './live-panel';

export const metadata: Metadata = {
  title: { absolute: 'Nightjar: uptime monitoring for small teams' },
  description: 'A landing page template from Vanguard OS, for a fictional uptime monitoring product.',
};

const ESCALATION = [
  {
    at: '0:00',
    title: 'Two regions see a failure',
    body: 'One failing region is usually a network blip. Two agreeing is an outage.',
  },
  {
    at: '0:30',
    title: 'On-call gets Slack and a push',
    body: 'With the failed check, the response body and a button to acknowledge.',
  },
  {
    at: '5:00',
    title: 'Nobody acknowledged: we call',
    body: 'A phone call that reads out what is down. Press 1 to acknowledge.',
  },
  {
    at: '10:00',
    title: 'Still nobody: the backup is paged',
    body: 'And then the whole team, if you want. You set the rules per monitor.',
  },
];

export default function LandingTemplate() {
  return (
    <div className="relative isolate min-h-dvh">
      <Backdrop lighting="split" fixed />
      <Navbar>
        <Link href="/templates/landing" className="rounded-control focus-ring">
          <NightjarLogo />
        </Link>
        <NavbarLinks>
          <NavbarLink href="#features">Product</NavbarLink>
          <NavbarLink href="#alerts">Alerts</NavbarLink>
          <NavbarLink href="#pricing">Pricing</NavbarLink>
          <NavbarLink href="#faq">FAQ</NavbarLink>
        </NavbarLinks>
        <NavbarActions>
          <Button
            variant="ghost"
            size="sm"
            className="hidden sm:inline-flex"
            render={<Link href="/templates/auth" />}
            nativeButton={false}
          >
            Sign in
          </Button>
          <Button variant="primary" size="sm" render={<Link href="/templates/auth/sign-up" />} nativeButton={false}>
            Start free
          </Button>
        </NavbarActions>
      </Navbar>

      <main>
        <Hero
          title="Know it’s down before your customers do."
          description="Nightjar checks your sites and APIs every 30 seconds from six regions, and wakes the right person only when something is really broken."
          actions={
            <>
              <Button variant="primary" size="lg" render={<Link href="/templates/auth/sign-up" />} nativeButton={false}>
                Start monitoring
              </Button>
              <Button variant="ghost" size="lg" render={<Link href="/templates/app" />} nativeButton={false}>
                Open the demo app
              </Button>
            </>
          }
          note="Free for 10 monitors. No card needed."
          aside={<LivePanel />}
        />

        <div id="features" className="scroll-mt-24">
          <FeatureGrid
            title="Everything that should wake you up, and nothing that shouldn’t."
            description="Checks, alerts, on-call and a status page, in one place, priced for teams of five, not five hundred."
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
                description: 'Show customers what’s down and what’s being done about it, on your own domain.',
              },
              {
                icon: <LockIcon />,
                title: 'Certificate and domain expiry',
                description: 'Reminders 30, 14 and 3 days before a certificate or a domain lapses.',
              },
              {
                icon: <UsersIcon />,
                title: 'On-call that’s fair',
                description: 'Rotations, overrides and handoff notes, so the same person isn’t up every night.',
              },
            ]}
          />
        </div>

        <section id="alerts" aria-labelledby="alerts-title" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 sm:px-6">
          <div className="flex max-w-2xl flex-col gap-3">
            <h2 id="alerts-title" className="text-title-2 font-semibold text-balance text-ink">
              What happens when Checkout goes down at 3 a.m.
            </h2>
            <p className="text-lead text-ink-2">Minutes after the first failed check, in order.</p>
          </div>
          <ol className="mt-12 grid gap-8 md:grid-cols-4 md:gap-6">
            {ESCALATION.map((s, i) => (
              <li
                key={s.at}
                className="relative flex flex-col gap-2 pl-6 before:absolute before:top-3 before:bottom-[-1.75rem] before:left-[3px] before:w-px before:bg-line-strong last:before:hidden md:pt-8 md:pl-0 md:before:top-[5px] md:before:right-[-1.5rem] md:before:bottom-auto md:before:left-4 md:before:h-px md:before:w-auto"
              >
                <span
                  aria-hidden
                  className={`absolute top-1.5 left-0 size-[7px] rounded-full md:top-[2px] ${i === 0 ? 'bg-gel shadow-[0_0_0_4px_var(--vg-gel-soft)]' : 'bg-ink-2'}`}
                />
                <span className="readout text-small text-ink-2">
                  <span className="sr-only">At </span>
                  {s.at}
                </span>
                <h3 className="text-body font-semibold text-ink">{s.title}</h3>
                <p className="text-small text-ink-2">{s.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section
          id="pricing"
          aria-labelledby="pricing-title"
          className="mx-auto flex max-w-6xl scroll-mt-24 flex-col gap-10 px-4 py-20 sm:px-6"
        >
          <div className="flex max-w-2xl flex-col gap-3">
            <h2 id="pricing-title" className="text-title-2 font-semibold text-ink">
              Pricing
            </h2>
            <p className="text-lead text-ink-2">Start free. Pay when you need faster checks and phone calls.</p>
          </div>
          <PricingTable
            yearlyNote="2 months free"
            plans={[
              {
                name: 'Free',
                description: 'For side projects and trying it out.',
                price: { monthly: 0, yearly: 0 },
                features: ['10 monitors', 'Checks every 3 minutes', 'Email alerts', '1 status page'],
                cta: { label: 'Start free', href: '/templates/auth/sign-up' },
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
                  'Status page on your domain',
                ],
                cta: { label: 'Start a 14-day trial', href: '/templates/auth/sign-up' },
                featured: 'Most teams pick this',
              },
              {
                name: 'Scale',
                description: 'For many teams and many services.',
                price: { monthly: null, yearly: null },
                features: ['Unlimited monitors', 'Single sign-on', 'Audit log', 'A named engineer for support'],
                cta: { label: 'Talk to us', href: '#faq' },
              },
            ]}
          />
        </section>

        <Testimonials
          items={[
            {
              quote:
                'We used to hear about outages from support tickets. Now the on-call phone rings first, and it only rings when something is actually broken.',
              name: 'Mei Tanaka',
              role: 'Head of Platform, a 40-person payments startup',
            },
            {
              quote: 'Setting up the status page took less time than writing our first incident update.',
              name: 'Kofi Mensah',
              role: 'CTO, a logistics API',
            },
            {
              quote: 'Two regions having to agree cut our false alarms to almost none.',
              name: 'Priya Shah',
              role: 'SRE, an online learning platform',
            },
          ]}
        />

        <div id="faq" className="scroll-mt-24">
          <FAQ
            items={[
              {
                question: 'How is a monitor marked down?',
                answer:
                  'When two of the regions checking it see failures in a row, three by default. You can change both numbers per monitor.',
              },
              {
                question: 'Where do checks run from?',
                answer:
                  'Frankfurt, London, Virginia, São Paulo, Mumbai and Singapore. You choose which regions each monitor uses.',
              },
              {
                question: 'What happens when I go over 10 monitors on Free?',
                answer: 'Nothing breaks. New monitors are saved but paused until you remove one or upgrade.',
              },
              {
                question: 'Can I cancel any time?',
                answer: 'Yes. You keep paid features until the end of the billing period, then move to Free. Your history stays.',
              },
            ]}
          />
        </div>

        <CTA
          title="Your first monitor takes a minute."
          description="Paste a URL, choose who gets alerted, done. Free for 10 monitors."
          actions={
            <>
              <Button variant="primary" size="lg" render={<Link href="/templates/auth/sign-up" />} nativeButton={false}>
                Start monitoring
              </Button>
              <Button variant="ghost" size="lg" render={<Link href="/templates/app" />} nativeButton={false}>
                Open the demo app
              </Button>
            </>
          }
        />
      </main>

      <Footer
        brand={<NightjarLogo />}
        blurb="Uptime monitoring, on-call and status pages for small teams."
        columns={[
          {
            title: 'Product',
            links: [
              { label: 'Monitoring', href: '#features' },
              { label: 'Alerts', href: '#alerts' },
              { label: 'Pricing', href: '#pricing' },
            ],
          },
          {
            title: 'Try it',
            links: [
              { label: 'Sign up', href: '/templates/auth/sign-up' },
              { label: 'Sign in', href: '/templates/auth' },
              { label: 'Demo app', href: '/templates/app' },
            ],
          },
          {
            title: 'Vanguard OS',
            links: [
              { label: 'Docs', href: '/docs' },
              { label: 'Components', href: '/docs/components' },
              { label: 'Templates', href: '/templates' },
            ],
          },
        ]}
        note="Nightjar is a fictional product. This page is a template from Vanguard OS; the people quoted are made up."
      />
      <TemplateBadge template="landing" />
    </div>
  );
}
