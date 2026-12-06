import type { Metadata } from 'next';
import Link from 'next/link';
import { COMPONENTS, GROUPS } from '@/content/components';
import { TEMPLATES } from '@/components/docs/nav';
import { Stage } from '@/components/docs/stage';
import { Composition } from '@/components/docs/demos';

export const metadata: Metadata = {
  title: 'Introduction',
  description: 'What Vanguard UI is, the rules behind it, and what’s in the kit.',
};

const RULES = [
  [
    'Glass sits on light.',
    'Every glass surface sits directly on a Backdrop. Inside glass, use solid surfaces; glass on glass turns to mud and costs frames.',
  ],
  [
    'One accent.',
    'Gel, the colour of the rim light, marks focus, selection and things that are on. Nothing else is coloured unless it means something.',
  ],
  [
    'Status comes with words.',
    'Green, amber and red always travel with a label or an icon, so nobody has to tell them apart to read them.',
  ],
  ['Numbers are readouts.', 'Tabular figures, so columns line up and live values don’t jitter.'],
  [
    'It degrades to solid.',
    'With reduced transparency on, or without backdrop-filter support, every glass surface becomes a solid one. Nothing breaks.',
  ],
];

export default function Introduction() {
  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-14">
      <header className="flex flex-col gap-4">
        <h1 className="text-title-1 font-semibold text-balance text-ink">A matte-black, frosted-glass design system</h1>
        <p className="max-w-2xl text-lead text-ink-2">
          Vanguard UI is a set of React components, page blocks and templates for startup landing pages and minimal SaaS products.
          You install the source into your app, one component at a time, and change whatever you like.
        </p>
        <div className="flex flex-wrap gap-3 pt-2 text-small">
          <Link href="/docs/installation" className="rounded-control bg-ink px-4 py-2 font-medium text-canvas hover:bg-white">
            Install it
          </Link>
          <Link
            href="/templates"
            className="rounded-control px-4 py-2 font-medium text-ink shadow-[inset_0_0_0_1px_var(--vg-line-strong)] hover:bg-white/5"
          >
            See the templates
          </Link>
        </div>
      </header>

      <h2 className="sr-only">A composition built from the kit</h2>
      <Stage className="min-h-96">
        <Composition />
      </Stage>

      <section aria-labelledby="idea" className="flex flex-col gap-4">
        <h2 id="idea" className="text-title-3 font-semibold text-ink">
          The idea
        </h2>
        <div className="flex max-w-2xl flex-col gap-4 text-body text-ink-2">
          <p>
            Frosted glass only works when there is something behind it to frost. Put a blur over flat black and it disappears. So
            Vanguard UI treats each page like a photo studio: a black canvas, a few dim softboxes behind the content, and smoked
            glass in front of them.
          </p>
          <p>
            Depth comes from the glass, not from drop shadows. Deeper glass blurs more and catches more light along its top edge.
            Switch the lighting under any preview in these docs to see it change.
          </p>
        </div>
      </section>

      <section aria-labelledby="rules" className="flex flex-col gap-4">
        <h2 id="rules" className="text-title-3 font-semibold text-ink">
          Five rules
        </h2>
        <dl className="grid gap-x-10 sm:grid-cols-2">
          {RULES.map(([t, d]) => (
            <div key={t} className="flex flex-col gap-1 border-t border-line py-4">
              <dt className="text-body font-medium text-ink">{t}</dt>
              <dd className="text-small text-ink-2">{d}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="inside" className="flex flex-col gap-4">
        <h2 id="inside" className="text-title-3 font-semibold text-ink">
          What’s inside
        </h2>
        <ul className="grid gap-x-10 sm:grid-cols-2">
          {GROUPS.map((g) => {
            const items = COMPONENTS.filter((c) => c.group === g);
            return (
              <li key={g} className="flex flex-col gap-1 border-t border-line py-4">
                <span className="flex items-baseline justify-between gap-3">
                  <span className="text-body font-medium text-ink">{g}</span>
                  <span className="readout text-small text-ink-2">{items.length}</span>
                </span>
                <span className="text-small text-ink-2">
                  {items.map((c, i) => (
                    <span key={c.slug}>
                      {i > 0 && ', '}
                      <Link href={`/docs/components/${c.slug}`} className="hover:text-ink hover:underline">
                        {c.name}
                      </Link>
                    </span>
                  ))}
                </span>
              </li>
            );
          })}
        </ul>
        <p className="text-small text-ink-2">
          Plus three templates for Nightjar, a made-up uptime monitoring product:{' '}
          {TEMPLATES.map((t, i) => (
            <span key={t.href}>
              {i > 0 && (i === TEMPLATES.length - 1 ? ' and ' : ', ')}
              <Link href={t.href} className="text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink">
                {t.title.toLowerCase()}
              </Link>
            </span>
          ))}
          .
        </p>
      </section>

      <section aria-labelledby="built" className="flex flex-col gap-4">
        <h2 id="built" className="text-title-3 font-semibold text-ink">
          How it’s built
        </h2>
        <div className="flex max-w-2xl flex-col gap-4 text-body text-ink-2">
          <p>
            Behaviour and accessibility come from Base UI: focus management, keyboard support and screen reader wiring are handled
            by tested primitives. Styling is Tailwind CSS v4, with every token in one CSS file.
          </p>
          <p>
            There is no npm package. Components are served from a registry that the shadcn CLI understands, so the source lands in
            your project and becomes yours.
          </p>
          <p>
            Type is SF Pro on Apple devices, where it is the system font, and Inter everywhere else. SF Pro’s licence doesn’t
            allow serving it from a website, so the kit asks the device for it instead.
          </p>
        </div>
      </section>
    </div>
  );
}
