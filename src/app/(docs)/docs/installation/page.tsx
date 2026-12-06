import type { Metadata } from 'next';
import Link from 'next/link';
import { CodeBlock } from '@/components/docs/code-block';
import { snippet } from '@/content/code';

export const metadata: Metadata = {
  title: 'Installation',
  description: 'Add the Vanguard OS theme and components to a Next.js app with the shadcn CLI.',
};

const STEPS = [
  {
    title: 'Start with a Tailwind CSS v4 app',
    body: 'Vanguard OS needs React 19 and Tailwind CSS v4. If you already have a Next.js app with shadcn set up, skip this step.',
    snippet: 'init',
  },
  {
    title: 'Add the theme',
    body: 'Adds the tokens, glass utilities, grain, focus styles and type scale to your global CSS file. Every component depends on it.',
    snippet: 'theme',
  },
  {
    title: 'Load the font',
    body: 'Apple devices use SF Pro automatically. Everyone else gets Inter, loaded as the CSS variable --font-vanguard.',
    snippet: 'font',
  },
  {
    title: 'Put light behind the page',
    body: 'Glass frosts what is behind it, so it needs something there. Add one Backdrop per page and choose its lighting: key, rim or split.',
    snippet: 'backdrop',
  },
  {
    title: 'Add components',
    body: 'Add components by URL. Each one brings the kit pieces and npm packages it depends on.',
    snippet: 'add',
  },
];

export default function Installation() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-12">
      <header className="flex flex-col gap-3">
        <h1 className="text-title-1 font-semibold text-ink">Installation</h1>
        <p className="text-lead text-ink-2">
          Five steps, about two minutes. You end up with the source in your project, not a dependency.
        </p>
      </header>
      <ol className="flex flex-col gap-12">
        {STEPS.map((s, i) => {
          const sn = snippet(s.snippet);
          return (
            <li key={s.title} className="grid gap-4 sm:grid-cols-[2.5rem_minmax(0,1fr)]">
              <span
                aria-hidden
                className="readout flex size-7 items-center justify-center rounded-full text-small font-semibold text-ink shadow-[inset_0_0_0_1px_var(--vg-line-strong)]"
              >
                {i + 1}
              </span>
              <div className="flex min-w-0 flex-col gap-3">
                <h2 className="text-title-3 font-semibold text-ink">{s.title}</h2>
                <p className="text-body text-ink-2">{s.body}</p>
                <CodeBlock html={sn.html} code={sn.code} />
              </div>
            </li>
          );
        })}
      </ol>
      <section aria-labelledby="next" className="flex flex-col gap-3 border-t border-line pt-8">
        <h2 id="next" className="text-title-3 font-semibold text-ink">
          Next
        </h2>
        <p className="text-body text-ink-2">
          Read{' '}
          <Link
            href="/docs/foundations"
            className="text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink"
          >
            Foundations
          </Link>{' '}
          for how light, glass and colour fit together, or browse the{' '}
          <Link
            href="/docs/components"
            className="text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink"
          >
            components
          </Link>
          . Not using Next.js? Any React app with Tailwind CSS v4 works, including Vite; skip the font step and load Inter however
          you normally load fonts.
        </p>
      </section>
    </div>
  );
}
