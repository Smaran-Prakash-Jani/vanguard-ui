import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Badge } from '@/components/ui/badge';
import { Glass } from '@/components/ui/glass';
import { Stage } from '@/components/docs/stage';
import { Composition, DialogDemo } from '@/components/docs/demos';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Foundations',
  description: 'Light, glass, colour, type, shape and motion: the rules every Vanguard component follows.',
};

/* Contrast, computed from the same hex values the theme uses. */
function luminance(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  const ch = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
}
function contrast(a: string, b: string) {
  const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
}
/** The brightest pixel of depth-1 glass under the key light, sampled from a screenshot. */
const BRIGHTEST_GLASS = '#434343';

const SURFACES = [
  { name: 'Canvas', token: 'canvas', hex: '#000000', use: 'The page. Made matte by grain, not by lifting the black.' },
  { name: 'Surface 1', token: 'surface-1', hex: '#0f0f10', use: 'Wells: inputs, tracks, code.' },
  { name: 'Surface 2', token: 'surface-2', hex: '#18181a', use: 'Solid controls inside glass.' },
  { name: 'Surface 3', token: 'surface-3', hex: '#222225', use: 'Hover.' },
  { name: 'Surface 4', token: 'surface-4', hex: '#2d2d31', use: 'Pressed and selected.' },
];

const INKS = [
  { name: 'Ink', token: 'ink', hex: '#ededef', use: 'Headings, body text, values.' },
  { name: 'Ink 2', token: 'ink-2', hex: '#b1b1b8', use: 'Descriptions, secondary labels.' },
  {
    name: 'Ink 3',
    token: 'ink-3',
    hex: '#8d8d95',
    use: 'Group labels, placeholders, hints. Solid surfaces only, never on glass.',
  },
];

const SCALE = [
  { token: 'display', size: '72 / 72', sample: 'Know first.' },
  { token: 'title-1', size: '48 / 50', sample: 'Every check, every region' },
  { token: 'title-2', size: '36 / 40', sample: 'Incidents this month' },
  { token: 'title-3', size: '24 / 30', sample: 'Response time by region' },
  { token: 'lead', size: '18 / 28', sample: 'A short introduction that sets up the page below it.' },
  { token: 'body', size: '16 / 24', sample: 'Body text for paragraphs and longer descriptions.' },
  { token: 'small', size: '14 / 20', sample: 'Interface text: buttons, inputs, table cells.' },
  { token: 'caption', size: '12 / 16', sample: 'Helper text, timestamps and footnotes.' },
];

const DEPTHS = [
  { depth: 1 as const, name: 'Panels', use: 'Cards, tiles, page sections', blur: '18 px', fill: '4% white', edge: '13%' },
  {
    depth: 2 as const,
    name: 'Chrome',
    use: 'Navigation bars, sidebars, toolbars',
    blur: '30 px',
    fill: '5.5% white',
    edge: '19%',
  },
  {
    depth: 3 as const,
    name: 'Overlays',
    use: 'Dialogs, menus, popovers, toasts',
    blur: '44 px',
    fill: '62% graphite',
    edge: '24%',
  },
];

function Section({ id, title, intro, children }: { id: string; title: string; intro: ReactNode; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="flex flex-col gap-8">
      <div className="flex max-w-[42rem] flex-col gap-3">
        <h2 id={`${id}-title`} className="text-title-2 font-semibold text-ink">
          {title}
        </h2>
        <p className="text-body text-ink-2">{intro}</p>
      </div>
      {children}
    </section>
  );
}

function Code({ children }: { children: string }) {
  return (
    <code className="rounded-[0.3125rem] bg-surface-2 px-1.5 py-0.5 whitespace-nowrap text-ink shadow-[inset_0_0_0_1px_var(--vg-line)]">
      {children}
    </code>
  );
}

function Swatch({ hex, className }: { hex: string; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn('block size-12 shrink-0 rounded-control shadow-[inset_0_0_0_1px_rgb(255_255_255/0.12)]', className)}
      style={{ backgroundColor: hex }}
    />
  );
}

export default function FoundationsPage() {
  return (
    <article className="flex flex-col gap-24 sm:gap-32">
      <header className="flex max-w-[44rem] flex-col gap-5">
        <h1 className="text-title-1 font-semibold text-ink sm:text-display">Foundations</h1>
        <p className="text-lead text-ink-2">
          Vanguard is made of three things: a matte black canvas, light, and frosted glass that only exists where there is light
          behind it. Everything else stays quiet, so those three can be seen.
        </p>
      </header>

      <Section
        id="light"
        title="Light"
        intro={
          <>
            Frosted glass shows what is behind it, softened. Over plain black there is nothing to soften, so glass disappears.
            Every screen that uses glass puts a <Code>Backdrop</Code> behind it: dim softboxes, set up the way a photographer
            lights a product. Try the setups below.
          </>
        }
      >
        <Stage lighting="split" contentClassName="min-h-[22rem] items-start sm:min-h-[26rem] sm:pt-24">
          <div className="grid w-full max-w-3xl gap-4 sm:grid-cols-3">
            {DEPTHS.map((d) => (
              <Glass key={d.depth} depth={d.depth} className="flex min-h-36 flex-col justify-between gap-6 p-5">
                <span className="text-small font-medium text-ink">Depth {d.depth}</span>
                <span className="flex flex-col gap-0.5">
                  <span className="text-small text-ink">{d.name}</span>
                  <span className="readout text-caption text-ink-2">Blur {d.blur}</span>
                </span>
              </Glass>
            ))}
          </div>
        </Stage>
        <dl className="grid gap-x-8 gap-y-5 sm:grid-cols-2 xl:grid-cols-4">
          {[
            ['Key', 'One large softbox, top left, and a faint fill opposite. The default for content pages.'],
            ['Rim', 'A gel-coloured strip on one side. For app screens, where content should stay calm.'],
            ['Split', 'Key and rim together. For heroes and the one moment a page is built around.'],
            ['Off', 'No light. Glass reads as a flat dark panel, so use solid surfaces instead.'],
          ].map(([term, def]) => (
            <div key={term} className="flex flex-col gap-1">
              <dt className="text-small font-semibold text-ink">{term}</dt>
              <dd className="text-small text-ink-2">{def}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section
        id="glass"
        title="Glass"
        intro="Three depths. Deeper glass blurs more and catches more light on its top edge. Nothing in Vanguard casts a drop shadow; height comes from frost and edge light."
      >
        <div
          role="region"
          aria-label="Glass depths"
          tabIndex={0}
          className="overflow-x-auto rounded-panel shadow-[inset_0_0_0_1px_var(--vg-line)] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-gel"
        >
          <table className="w-full min-w-[36rem] text-left text-small">
            <caption className="sr-only">Glass depths</caption>
            <thead className="text-ink-2">
              <tr className="border-b border-line">
                <th scope="col" className="px-4 py-3 font-medium">
                  Depth
                </th>
                <th scope="col" className="px-4 py-3 font-medium">
                  Used for
                </th>
                <th scope="col" className="px-4 py-3 text-right font-medium">
                  Blur
                </th>
                <th scope="col" className="px-4 py-3 text-right font-medium">
                  Fill
                </th>
                <th scope="col" className="px-4 py-3 text-right font-medium">
                  Edge light
                </th>
                <th scope="col" className="px-4 py-3 font-medium">
                  Class
                </th>
              </tr>
            </thead>
            <tbody>
              {DEPTHS.map((d) => (
                <tr key={d.depth} className="border-b border-line last:border-b-0">
                  <th scope="row" className="px-4 py-3 font-medium text-ink">
                    {d.depth}, {d.name.toLowerCase()}
                  </th>
                  <td className="px-4 py-3 text-ink-2">{d.use}</td>
                  <td className="readout px-4 py-3 text-right text-ink">{d.blur}</td>
                  <td className="readout px-4 py-3 text-right text-ink">{d.fill}</td>
                  <td className="readout px-4 py-3 text-right text-ink">{d.edge}</td>
                  <td className="px-4 py-3">
                    <Code>{d.depth === 2 ? 'glass' : `glass glass-${d.depth}`}</Code>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <ul className="flex max-w-[38rem] flex-col gap-4 text-body text-ink-2">
            <li>
              <span className="font-medium text-ink">Glass sits directly on a backdrop.</span> Anything inside glass, like an
              input or a selected tab, uses a solid surface.
            </li>
            <li>
              <span className="font-medium text-ink">No glass on glass.</span> A second layer of frost turns the first to mud, and
              every layer costs the browser another blur.
            </li>
            <li>
              <span className="font-medium text-ink">It degrades to solid.</span> With reduced transparency turned on, or in a
              browser without backdrop filters, each depth becomes a solid surface of the same weight.
            </li>
          </ul>
          <Stage lighting="key" controls={false} contentClassName="min-h-56 gap-4 grid grid-cols-2">
            <Glass className="flex h-36 flex-col justify-end p-4">
              <span className="text-small text-ink">Frosted</span>
            </Glass>
            <div className="flex h-36 flex-col justify-end rounded-panel bg-(--vg-glass-2-solid) p-4 shadow-[inset_0_1px_0_0_var(--vg-glass-2-edge),inset_0_0_0_1px_rgb(255_255_255/0.06)]">
              <span className="text-small text-ink">Reduced transparency</span>
            </div>
          </Stage>
        </div>
      </Section>

      <Section
        id="colour"
        title="Colour"
        intro="Black, four solid surfaces, three inks, one accent and three status colours. That is the whole palette; any other colour on screen comes from the light."
      >
        <div className="grid gap-12 lg:grid-cols-2">
          <div className="flex flex-col gap-4">
            <h3 className="text-lead font-semibold text-ink">Canvas and surfaces</h3>
            <ul className="flex flex-col gap-3">
              {SURFACES.map((s) => (
                <li key={s.token} className="flex items-center gap-4">
                  <Swatch hex={s.hex} className={s.token === 'canvas' ? 'grain-canvas' : undefined} />
                  <div className="flex min-w-0 flex-col">
                    <span className="text-small text-ink">
                      {s.name} <span className="readout text-ink-3">{s.hex}</span>
                    </span>
                    <span className="text-small text-ink-2">{s.use}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-4">
            <h3 className="text-lead font-semibold text-ink">Ink</h3>
            <ul className="flex flex-col gap-3">
              {INKS.map((s) => (
                <li key={s.token} className="flex items-center gap-4">
                  <span
                    aria-hidden
                    className="flex size-12 shrink-0 items-center justify-center rounded-control bg-surface-1 text-title-3 font-semibold shadow-[inset_0_0_0_1px_var(--vg-line)]"
                    style={{ color: s.hex }}
                  >
                    Aa
                  </span>
                  <div className="flex min-w-0 flex-col">
                    <span className="text-small text-ink">
                      {s.name} <span className="readout text-ink-3">{s.hex}</span>
                    </span>
                    <span className="text-small text-ink-2">
                      {s.use}{' '}
                      <span className="readout">
                        {contrast(s.hex, '#000000').toFixed(1)}:1 on black,{' '}
                        {s.token === 'ink-3'
                          ? `${contrast(s.hex, '#18181a').toFixed(1)}:1 on surface 2.`
                          : `${contrast(s.hex, BRIGHTEST_GLASS).toFixed(1)}:1 on the brightest glass.`}
                      </span>
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-4">
            <h3 className="text-lead font-semibold text-ink">Gel</h3>
            <div className="flex items-start gap-4">
              <Swatch hex="#a3bdff" />
              <p className="max-w-[30rem] text-small text-ink-2">
                The one accent, named after the coloured filter a photographer puts over a rim light. It marks focus, selection
                and switches that are on. It is never a button colour, a heading colour or decoration, and charts don’t use it:
                they have their own set, below.
              </p>
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <h3 className="text-lead font-semibold text-ink">Status</h3>
            <div className="flex flex-wrap gap-2">
              <Badge tone="good" dot>
                Operational
              </Badge>
              <Badge tone="warn" dot>
                Slow
              </Badge>
              <Badge tone="bad" dot>
                Down
              </Badge>
            </div>
            <p className="max-w-[30rem] text-small text-ink-2">
              Reserved for state. A status colour always comes with a word or an icon, so nobody has to tell green from red to
              read it.
            </p>
          </div>
          <div className="flex flex-col gap-4 lg:col-span-2">
            <h3 className="text-lead font-semibold text-ink">Charts</h3>
            <div className="flex flex-wrap items-start gap-x-8 gap-y-4">
              <ul className="flex gap-3">
                {[
                  ['Series 1', '#5f8df0'],
                  ['Series 2', '#e2702a'],
                  ['Series 3', '#0ea888'],
                ].map(([name, hex]) => (
                  <li key={hex} className="flex flex-col gap-2">
                    <Swatch hex={hex!} />
                    <span className="text-caption text-ink-2">
                      {name} <span className="readout text-ink-3">{hex}</span>
                    </span>
                  </li>
                ))}
              </ul>
              <p className="max-w-[30rem] text-small text-ink-2">
                Three colours, tested to stay distinct for the common kinds of colour blindness and against the glass. A chart
                shows at most three series; colour follows the series, not its rank, and every chart has a legend and a table view
                so colour is never the only way to read it.
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section
        id="type"
        title="Type"
        intro={
          <>
            SF Pro on Apple devices, where it is the system font, and Inter everywhere else. Both draw their letters differently
            at small and large sizes, so captions stay open and headlines stay tight. Numbers and data use tabular figures, so
            columns line up and a readout holds still while it updates. Apply it with <Code>readout</Code>.
          </>
        }
      >
        <div className="grid grid-cols-[minmax(0,1fr)] gap-6 sm:grid-cols-2">
          <div className="flex flex-col gap-2 rounded-panel bg-surface-1 p-6 shadow-[inset_0_0_0_1px_var(--vg-line)]">
            <span className="text-caption text-ink-2">Proportional figures, for prose</span>
            <span className="text-title-2 font-medium proportional-nums text-ink sm:text-title-1">99.982% 142 ms</span>
          </div>
          <div className="flex flex-col gap-2 rounded-panel bg-surface-1 p-6 shadow-[inset_0_0_0_1px_var(--vg-line)]">
            <span className="text-caption text-ink-2">Readout: tabular figures, for data</span>
            <span className="readout text-title-2 font-medium text-ink sm:text-title-1">99.982% 142 ms</span>
          </div>
        </div>
        <ul className="flex flex-col">
          {SCALE.map((s) => (
            <li
              key={s.token}
              className="grid items-baseline gap-x-8 gap-y-1 border-t border-line py-5 sm:grid-cols-[13rem_minmax(0,1fr)]"
            >
              <span className="flex gap-3 text-small">
                <Code>{`text-${s.token}`}</Code>
                <span className="readout text-ink-3">{s.size}</span>
              </span>
              <span
                className={cn(
                  'min-w-0 text-ink',
                  {
                    display: 'text-title-1 font-semibold sm:text-display',
                    'title-1': 'text-title-2 font-semibold sm:text-title-1',
                    'title-2': 'text-title-2 font-semibold',
                    'title-3': 'text-title-3 font-semibold',
                    lead: 'text-lead',
                    body: 'text-body',
                    small: 'text-small',
                    caption: 'text-caption',
                  }[s.token],
                )}
              >
                {s.sample}
              </span>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="shape"
        title="Shape"
        intro="Three radii that follow size. Controls are the tightest, panels are softer, overlays are softest. Nested shapes stay concentric: an inner radius is the outer radius minus the padding between them."
      >
        <div className="flex flex-wrap items-center gap-10">
          <div className="flex size-64 shrink-0 items-center justify-center rounded-overlay bg-surface-1 p-4 shadow-[inset_0_0_0_1px_var(--vg-line-strong)]">
            <div className="flex size-full items-end rounded-panel bg-surface-2 p-3 shadow-[inset_0_0_0_1px_var(--vg-line-strong)]">
              <div className="flex h-9 w-full items-center justify-center rounded-control bg-surface-4 text-small text-ink shadow-[inset_0_0_0_1px_var(--vg-line-strong)]">
                Control
              </div>
            </div>
          </div>
          <dl className="grid grid-cols-[auto_auto] gap-x-8 gap-y-3 text-small">
            {[
              ['Control', '8 px', 'rounded-control'],
              ['Panel', '14 px', 'rounded-panel'],
              ['Overlay', '20 px', 'rounded-overlay'],
              ['Pill', 'full', 'rounded-full, for badges and switches'],
            ].map(([n, r, c]) => (
              <div key={n} className="contents">
                <dt className="text-ink">
                  {n} <span className="readout text-ink-3">{r}</span>
                </dt>
                <dd className="text-ink-2">{c}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Section
        id="motion"
        title="Motion"
        intro="Things move only when someone does something, and only to show what changed. Overlays frost over as they open: the blur animates in with the fade, the way breath clouds glass."
      >
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <dl className="grid grid-cols-[auto_auto_1fr] gap-x-6 gap-y-3 text-small">
            {[
              ['Press', '120 ms', 'Buttons and toggles answering a click.'],
              ['Pop', '200 ms', 'Menus, popovers, tab indicators, switches.'],
              ['Frost', '320 ms', 'Dialogs and sheets frosting over.'],
            ].map(([n, d, u]) => (
              <div key={n} className="contents">
                <dt className="text-ink">{n}</dt>
                <dd className="readout text-ink">{d}</dd>
                <dd className="text-ink-2">{u}</dd>
              </div>
            ))}
          </dl>
          <p className="pt-2 text-small text-ink-2">
            Everything eases out. With reduced motion turned on, transitions finish instantly.
          </p>
          <Stage lighting="key" controls={false} contentClassName="min-h-56">
            <DialogDemo />
          </Stage>
        </div>
      </Section>

      <Section
        id="together"
        title="Together"
        intro="Light, glass, solid controls inside it, one accent and status words. Switch the light to see how much of the look comes from it."
      >
        <Stage lighting="split" contentClassName="min-h-[36rem] py-10">
          <Composition />
        </Stage>
      </Section>
    </article>
  );
}
