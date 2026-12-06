import { COMPONENTS, GROUPS } from '@/content/components';

export type NavItem = { title: string; href: string };
export type NavGroup = { title: string; items: NavItem[] };

export const FOUNDATIONS: NavItem[] = [
  { title: 'Light', href: '/docs/foundations#light' },
  { title: 'Glass', href: '/docs/foundations#glass' },
  { title: 'Colour', href: '/docs/foundations#colour' },
  { title: 'Type', href: '/docs/foundations#type' },
  { title: 'Shape', href: '/docs/foundations#shape' },
  { title: 'Motion', href: '/docs/foundations#motion' },
];

export const TEMPLATES: (NavItem & { description: string })[] = [
  {
    title: 'Landing page',
    href: '/templates/landing',
    description: 'Hero with a live product panel, features, pricing, quotes, FAQ.',
  },
  {
    title: 'Sign in and onboarding',
    href: '/templates/auth',
    description: 'Sign in, sign up, a verification code and three setup steps.',
  },
  { title: 'SaaS app', href: '/templates/app', description: 'Dashboard, monitors table, details, settings and ⌘K.' },
];

export const NAV: NavGroup[] = [
  {
    title: 'Get started',
    items: [
      { title: 'Introduction', href: '/docs' },
      { title: 'Installation', href: '/docs/installation' },
      { title: 'Components', href: '/docs/components' },
      { title: 'Templates', href: '/templates' },
    ],
  },
  { title: 'Foundations', items: FOUNDATIONS },
  ...GROUPS.map((g) => ({
    title: g,
    items: COMPONENTS.filter((c) => c.group === g).map((c) => ({ title: c.name, href: `/docs/components/${c.slug}` })),
  })),
];
