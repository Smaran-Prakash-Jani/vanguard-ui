import Image from 'next/image';
import Link from 'next/link';
import { AccessibilityIcon, BlocksIcon, ChartSplineIcon, CodeIcon, ContrastIcon, LayoutTemplateIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Navbar, NavbarActions, NavbarLink, NavbarLinks } from '@/components/ui/navbar';
import { CTA } from '@/components/blocks/cta';
import { FeatureGrid } from '@/components/blocks/feature-grid';
import { Footer } from '@/components/blocks/footer';
import { Hero } from '@/components/blocks/hero';
import { Command } from '@/components/docs/code-block';
import { Logo } from '@/components/docs/logo';
import { TEMPLATES } from '@/components/docs/nav';
import { KitSampler } from '@/components/home/kit-sampler';
import { LightSwitch, LitPage } from '@/components/home/lighting';
import { COMPONENTS } from '@/content/components';
import { REGISTRY_BASE } from '@/content/code';

const GITHUB = 'https://github.com/Smaran-Prakash-Jani/vanguard-os';
const SHOTS: Record<string, string> = { '/templates/landing': 'landing', '/templates/auth': 'auth', '/templates/app': 'app' };

export default function Home() {
  return (
    <LitPage>
      <Navbar>
        <Link href="/" className="flex items-center gap-2.5 rounded-control font-semibold text-ink focus-ring">
          <Logo className="size-6" />
          Vanguard OS
        </Link>
        <NavbarLinks>
          <NavbarLink href="/docs">Docs</NavbarLink>
          <NavbarLink href="/docs/components">Components</NavbarLink>
          <NavbarLink href="/templates">Templates</NavbarLink>
          <NavbarLink href={GITHUB}>GitHub</NavbarLink>
        </NavbarLinks>
        <NavbarActions>
          <Button variant="primary" size="sm" render={<Link href="/docs/installation" />} nativeButton={false}>
            Get started
          </Button>
        </NavbarActions>
      </Navbar>

      <main>
        <Hero
          title="Frosted glass, lit like a studio."
          description={`Vanguard OS is a matte-black design system for startup landing pages and minimal SaaS apps: ${COMPONENTS.length} accessible React components, charts and blocks, and three templates. Copy any piece into your app with one command.`}
          actions={
            <>
              <Button variant="primary" size="lg" render={<Link href="/docs" />} nativeButton={false}>
                Read the docs
              </Button>
              <Button variant="ghost" size="lg" render={<Link href="/templates" />} nativeButton={false}>
                See the templates
              </Button>
            </>
          }
          note={
            <span className="block w-full max-w-md">
              <Command command={`npx shadcn@latest add ${REGISTRY_BASE}/r/vanguard-theme.json`} />
            </span>
          }
          aside={
            <div className="flex flex-col gap-4">
              <KitSampler />
              <LightSwitch />
            </div>
          }
        />

        <section aria-labelledby="templates-title" className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-20 sm:px-6">
          <div className="flex max-w-2xl flex-col gap-3">
            <h2 id="templates-title" className="text-title-2 font-semibold text-balance text-ink">
              Three templates, one made-up company
            </h2>
            <p className="text-lead text-ink-2">
              Nightjar is a fictional uptime monitor. Its landing page, sign-in flow and app are built only from the kit, and you
              can click through all of them.
            </p>
          </div>
          <ul className="grid gap-8 md:grid-cols-3">
            {TEMPLATES.map((t) => (
              <li key={t.href} className="flex flex-col gap-4">
                <Link
                  href={t.href}
                  className="group block overflow-hidden rounded-panel shadow-[inset_0_0_0_1px_var(--vg-line)] focus-ring"
                >
                  <Image
                    src={`/shots/${SHOTS[t.href]}.webp`}
                    alt={`The ${t.title.toLowerCase()} template`}
                    width={1200}
                    height={750}
                    className="aspect-[1.6] w-full object-cover object-top opacity-90 transition-opacity group-hover:opacity-100"
                  />
                </Link>
                <div className="flex flex-col gap-1">
                  <h3 className="text-body font-semibold text-ink">
                    <Link href={t.href} className="hover:underline">
                      {t.title}
                    </Link>
                  </h3>
                  <p className="text-small text-ink-2">{t.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <FeatureGrid
          title="Built to be taken apart"
          description="Every piece is a file you own. Change it, delete half of it, keep what works."
          features={[
            {
              icon: <CodeIcon />,
              title: 'Source, not a package',
              description: 'The shadcn CLI copies each component into your project. No version to pin and nothing to override.',
            },
            {
              icon: <AccessibilityIcon />,
              title: 'Accessible underneath',
              description:
                'Base UI handles focus, keyboard support and screen reader wiring. Every page in the docs lists the keys.',
            },
            {
              icon: <ContrastIcon />,
              title: 'Checked contrast on glass',
              description:
                'Text contrast is measured over the brightest part of the light, and glass turns solid when people ask for less transparency.',
            },
            {
              icon: <ChartSplineIcon />,
              title: 'Charts you can read aloud',
              description:
                'Arrow keys step through each point, every chart has a table view, and the colours are tested for colour blindness.',
            },
            {
              icon: <BlocksIcon />,
              title: 'Blocks that fit anywhere',
              description: 'Hero, pricing, FAQ and the rest respond to the width they are given, not the width of the window.',
            },
            {
              icon: <LayoutTemplateIcon />,
              title: 'Templates that work',
              description:
                'Forms validate, tables sort and filter, dialogs confirm, toasts report back. Fake data, real behaviour.',
            },
          ]}
        />

        <CTA
          title="Start with the theme."
          description="Tokens, glass, grain and focus styles in one command. Then add components as you need them."
          actions={
            <>
              <Button variant="primary" size="lg" render={<Link href="/docs/installation" />} nativeButton={false}>
                Install Vanguard OS
              </Button>
              <Button variant="ghost" size="lg" render={<a href={GITHUB} />} nativeButton={false}>
                View on GitHub
              </Button>
            </>
          }
        />
      </main>

      <Footer
        brand={
          <span className="flex items-center gap-2.5 font-semibold text-ink">
            <Logo className="size-6" />
            Vanguard OS
          </span>
        }
        blurb="A matte-black, frosted-glass design system for React and Tailwind CSS."
        columns={[
          {
            title: 'Docs',
            links: [
              { label: 'Introduction', href: '/docs' },
              { label: 'Installation', href: '/docs/installation' },
              { label: 'Foundations', href: '/docs/foundations' },
            ],
          },
          {
            title: 'Kit',
            links: [
              { label: 'Components', href: '/docs/components' },
              { label: 'Charts', href: '/docs/components/area-chart' },
              { label: 'Blocks', href: '/docs/components/hero' },
            ],
          },
          { title: 'Templates', links: TEMPLATES.map((t) => ({ label: t.title, href: t.href })) },
        ]}
        note={
          <>
            Built by Smaran Prakash Jani on Base UI and Tailwind CSS. Source on{' '}
            <a href={GITHUB} className="text-ink-2 hover:text-ink">
              GitHub
            </a>
            .
          </>
        }
      />
    </LitPage>
  );
}
