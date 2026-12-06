import type { Metadata } from 'next';
import Link from 'next/link';
import { COMPONENTS, GROUPS } from '@/content/components';

export const metadata: Metadata = {
  title: 'Components',
  description: 'Every component, chart and block in Vanguard OS, each installable with one command.',
};

const GROUP_NOTES: Record<string, string> = {
  Surfaces: 'Light, glass and the panels made from it.',
  Actions: 'Things you press.',
  Forms: 'Inputs, each wired to its label and error.',
  Display: 'Status, data and content.',
  Overlays: 'Layers above the page, all frosted.',
  Navigation: 'Getting around.',
  Charts: 'Inline SVG, keyboard-readable, with a table view.',
  Blocks: 'Whole sections for landing pages and apps.',
};

export default function ComponentsIndex() {
  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-14">
      <header className="flex flex-col gap-3">
        <h1 className="text-title-1 font-semibold text-ink">Components</h1>
        <p className="max-w-2xl text-lead text-ink-2">
          {COMPONENTS.length} pieces built on Base UI and Tailwind CSS. Each page has a live example, the install command, the
          props and the full source.
        </p>
      </header>
      {GROUPS.map((g) => (
        <section key={g} aria-labelledby={`g-${g}`} className="flex flex-col gap-4">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h2 id={`g-${g}`} className="text-title-3 font-semibold text-ink">
              {g}
            </h2>
            <p className="text-small text-ink-2">{GROUP_NOTES[g]}</p>
          </div>
          <ul className="grid gap-x-8 sm:grid-cols-2">
            {COMPONENTS.filter((c) => c.group === g).map((c) => (
              <li key={c.slug} className="border-t border-line">
                <Link href={`/docs/components/${c.slug}`} className="group flex flex-col gap-1 py-4">
                  <span className="text-body font-medium text-ink group-hover:text-gel">{c.name}</span>
                  <span className="line-clamp-2 text-small text-ink-2">{c.description}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
