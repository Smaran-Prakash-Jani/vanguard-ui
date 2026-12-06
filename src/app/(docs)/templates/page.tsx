import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRightIcon, CodeIcon } from 'lucide-react';
import { TEMPLATES } from '@/components/docs/nav';

export const metadata: Metadata = {
  title: 'Templates',
  description: 'A landing page, a sign-in and onboarding flow, and a SaaS app, built only from Vanguard OS.',
};

const REPO = 'https://github.com/Smaran-Prakash-Jani/vanguard-os/tree/main/src/app/templates';
const DETAILS: Record<string, { shot: string; source: string; pages: string[] }> = {
  '/templates/landing': {
    shot: 'landing',
    source: 'landing',
    pages: ['Hero with a live product panel', 'Features', 'Escalation timeline', 'Pricing', 'Quotes', 'FAQ', 'Footer'],
  },
  '/templates/auth': {
    shot: 'auth',
    source: 'auth',
    pages: ['Sign in', 'Sign up with password rules', 'Verification code', 'Three-step onboarding'],
  },
  '/templates/app': {
    shot: 'app',
    source: 'app',
    pages: [
      'Dashboard with charts',
      'Monitors: sort, filter, select, bulk actions',
      'Details sheet',
      'Incidents',
      'Settings with a danger zone',
      '⌘K',
    ],
  },
};

export default function TemplatesIndex() {
  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-14">
      <header className="flex flex-col gap-3">
        <h1 className="text-title-1 font-semibold text-ink">Templates</h1>
        <p className="max-w-2xl text-lead text-ink-2">
          Three templates for Nightjar, a made-up uptime monitoring company, built only from the kit. They run on fake data, but
          every form validates and every button does something. Open one, then read its source.
        </p>
      </header>
      <ul className="flex flex-col gap-16">
        {TEMPLATES.map((t, i) => {
          const d = DETAILS[t.href]!;
          return (
            <li key={t.href} className="grid items-start gap-6 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:gap-10">
              <Link
                href={t.href}
                className="group block overflow-hidden rounded-overlay shadow-[inset_0_0_0_1px_var(--vg-line)] focus-ring"
              >
                <Image
                  src={`/shots/${d.shot}.webp`}
                  alt={`The ${t.title.toLowerCase()} template`}
                  width={1200}
                  height={750}
                  loading={i === 0 ? 'eager' : undefined}
                  className="aspect-[1.6] w-full object-cover object-top opacity-90 transition-opacity group-hover:opacity-100"
                />
              </Link>
              <div className="flex flex-col gap-4">
                <h2 className="text-title-3 font-semibold text-ink">{t.title}</h2>
                <p className="text-body text-ink-2">{t.description}</p>
                <ul className="flex flex-col gap-1.5 text-small text-ink-2">
                  {d.pages.map((p) => (
                    <li key={p} className="flex gap-2.5">
                      <span aria-hidden className="mt-2 size-1 shrink-0 rounded-full bg-ink-3" />
                      {p}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-3 pt-1 text-small">
                  <Link
                    href={t.href}
                    className="flex items-center gap-1.5 rounded-control bg-ink px-4 py-2 font-medium text-canvas hover:bg-white"
                  >
                    Open full screen
                    <ArrowUpRightIcon aria-hidden className="size-4" />
                  </Link>
                  <a
                    href={`${REPO}/${d.source}`}
                    className="flex items-center gap-1.5 rounded-control px-4 py-2 font-medium text-ink shadow-[inset_0_0_0_1px_var(--vg-line-strong)] hover:bg-white/5"
                  >
                    <CodeIcon aria-hidden className="size-4" />
                    View source
                  </a>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
