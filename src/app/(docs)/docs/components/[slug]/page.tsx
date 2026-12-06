import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { ArrowLeftIcon, ArrowRightIcon } from 'lucide-react';
import { COMPONENTS, bySlug } from '@/content/components';
import { codeFor } from '@/content/code';
import { DEMOS } from '@/demos';
import { Stage } from '@/components/docs/stage';
import { CodeBlock, Command } from '@/components/docs/code-block';
import type { Lighting } from '@/components/ui/backdrop';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { cn } from '@/lib/utils';

export function generateStaticParams() {
  return COMPONENTS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<'/docs/components/[slug]'>): Promise<Metadata> {
  const doc = bySlug((await params).slug);
  return doc ? { title: doc.name, description: doc.description } : {};
}

/** How each preview is lit and framed. Blocks run edge to edge. */
const STAGE: Record<string, { lighting?: Lighting; controls?: boolean; content?: string }> = {
  backdrop: { lighting: 'off', controls: false },
  'app-shell': { lighting: 'off', controls: false, content: 'p-0 sm:p-0' },
  navbar: { content: 'p-4 sm:p-8' },
  footer: { lighting: 'key', content: 'p-0 sm:p-0 items-stretch' },
  'pricing-table': { content: 'p-0 sm:p-0' },
  cta: { lighting: 'off', controls: false, content: 'p-0 sm:p-0' },
};

export default function ComponentPage({ params }: PageProps<'/docs/components/[slug]'>) {
  // The slug is URL data: reading it inside Suspense keeps one shared, instant shell for every component link.
  return (
    <Suspense fallback={<PageSkeleton />}>
      <ComponentDoc params={params} />
    </Suspense>
  );
}

function PageSkeleton() {
  return (
    <div aria-busy="true" className="mx-auto flex max-w-4xl flex-col gap-14">
      <div className="flex flex-col gap-3">
        <div className="h-5 w-40 rounded-full bg-surface-2" />
        <div className="h-12 w-64 rounded-control bg-surface-2" />
        <div className="h-7 w-full max-w-xl rounded-control bg-surface-2" />
      </div>
      <div className="min-h-80 rounded-overlay bg-surface-1 shadow-[inset_0_0_0_1px_var(--vg-line)]" />
    </div>
  );
}

async function ComponentDoc({ params }: { params: PageProps<'/docs/components/[slug]'>['params'] }) {
  const { slug } = await params;
  const doc = bySlug(slug);
  const code = codeFor(slug);
  const Demo = DEMOS[slug];
  if (!doc || !code || !Demo) notFound();

  const i = COMPONENTS.indexOf(doc);
  const prev = COMPONENTS[i - 1];
  const next = COMPONENTS[i + 1];
  const stage = STAGE[slug] ?? {};
  const kitDeps = code.registryDependencies.filter((d) => !['vanguard-theme', 'utils', 'surfaces', 'chart-core'].includes(d));

  return (
    <article className="mx-auto flex max-w-4xl flex-col gap-14">
      <header className="flex flex-col gap-3">
        <p className="text-small text-ink-2">
          <Link href="/docs/components" className="hover:text-ink">
            Components
          </Link>{' '}
          / {doc.group}
        </p>
        <h1 className="text-title-1 font-semibold text-ink">{doc.name}</h1>
        <p className="max-w-2xl text-lead text-ink-2">{doc.description}</p>
      </header>

      <h2 className="sr-only">Preview</h2>
      <Stage
        lighting={stage.lighting}
        controls={stage.controls}
        className={cn(doc.wide ? 'min-h-0' : 'min-h-80')}
        contentClassName={cn(doc.wide && 'px-0 sm:px-0', stage.content)}
      >
        <Demo />
      </Stage>

      <Section id="installation" title="Installation">
        <Command command={code.install} />
        <p className="text-small text-ink-2">
          Copies{' '}
          {code.files.map((f, n) => (
            <span key={f.path}>
              {n > 0 && ', '}
              <code className="text-ink">{f.path}</code>
            </span>
          ))}{' '}
          into your project
          {kitDeps.length > 0 && (
            <>
              , with{' '}
              {kitDeps.map((d, n) => (
                <span key={d}>
                  {n > 0 && (n === kitDeps.length - 1 ? ' and ' : ', ')}
                  <Link
                    href={`/docs/components/${d}`}
                    className="text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink"
                  >
                    {bySlug(d)?.name ?? d}
                  </Link>
                </span>
              ))}
            </>
          )}
          .{' '}
          {code.dependencies.length > 0 && (
            <>It also installs {code.dependencies.map((d) => d.replace(/@\^.*$/, '')).join(' and ')} from npm.</>
          )}{' '}
          New to the kit? Start with{' '}
          <Link
            href="/docs/installation"
            className="text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink"
          >
            Installation
          </Link>
          .
        </p>
      </Section>

      {code.usage && (
        <Section id="usage" title="Usage" intro="The example above, in full.">
          <CodeBlock html={code.usage.html} code={code.usage.code} title={`${slug}-demo.tsx`} />
        </Section>
      )}

      {doc.props && (
        <Section id="props" title="Props">
          <div className="well rounded-panel px-2">
            <Table scrollLabel="Props table">
              <TableHeader>
                <TableRow>
                  <TableHead scope="col">Prop</TableHead>
                  <TableHead scope="col">Type</TableHead>
                  <TableHead scope="col">Default</TableHead>
                  <TableHead scope="col" className="min-w-64">
                    What it does
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {doc.props.map(([name, type, def, what]) => (
                  <TableRow key={name}>
                    <TableCell className="align-top font-mono text-[0.8125rem] whitespace-nowrap text-ink">{name}</TableCell>
                    <TableCell className="max-w-64 align-top font-mono text-[0.8125rem] text-ink-2">{type}</TableCell>
                    <TableCell className="align-top font-mono text-[0.8125rem] whitespace-nowrap text-ink-2">{def}</TableCell>
                    <TableCell className="align-top text-ink-2">{what}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </Section>
      )}

      {doc.a11y && (
        <Section id="accessibility" title="Keyboard and screen readers">
          <ul className="flex flex-col gap-2 text-body text-ink-2">
            {doc.a11y.map((line) => (
              <li key={line} className="flex gap-3">
                <span aria-hidden className="mt-2.5 size-1 shrink-0 rounded-full bg-ink-3" />
                {line}
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Section id="source" title="Source" intro="This is the file the install command copies. It’s yours to change.">
        {code.files.map((f) => (
          <details key={f.path} className="group">
            <summary className="flex max-w-full cursor-pointer list-none flex-wrap items-center gap-x-2 gap-y-1 rounded-control py-1 text-small text-ink-2 hover:text-ink [&::-webkit-details-marker]:hidden">
              <ArrowRightIcon aria-hidden className="size-4 transition-transform group-open:rotate-90" />
              <span className="min-w-0 font-mono break-all">{f.path}</span>
              <span className="readout text-ink-3">{f.code.split('\n').length} lines</span>
            </summary>
            <CodeBlock html={f.html} code={f.code} className="mt-3" />
          </details>
        ))}
      </Section>

      <nav aria-label="Previous and next" className="grid gap-3 border-t border-line pt-8 sm:grid-cols-2">
        {prev ? (
          <Link href={`/docs/components/${prev.slug}`} className="flex flex-col gap-1 rounded-panel p-4 hover:bg-white/4">
            <span className="flex items-center gap-1.5 text-caption text-ink-2">
              <ArrowLeftIcon aria-hidden className="size-3.5" /> Previous
            </span>
            <span className="text-body font-medium text-ink">{prev.name}</span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link
            href={`/docs/components/${next.slug}`}
            className="flex flex-col items-end gap-1 rounded-panel p-4 text-right hover:bg-white/4"
          >
            <span className="flex items-center gap-1.5 text-caption text-ink-2">
              Next <ArrowRightIcon aria-hidden className="size-3.5" />
            </span>
            <span className="text-body font-medium text-ink">{next.name}</span>
          </Link>
        )}
      </nav>
    </article>
  );
}

function Section({ id, title, intro, children }: { id: string; title: string; intro?: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="flex scroll-mt-20 flex-col gap-4">
      <h2 id={`${id}-title`} className="text-title-3 font-semibold text-ink">
        {title}
      </h2>
      {intro && <p className="-mt-2 text-body text-ink-2">{intro}</p>}
      {children}
    </section>
  );
}
