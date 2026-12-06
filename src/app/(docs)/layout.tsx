import Link from 'next/link';
import { Logo } from '@/components/docs/logo';
import { DocsSearch } from '@/components/docs/docs-search';
import { MobileNav } from '@/components/docs/mobile-nav';
import { NAV } from '@/components/docs/nav';
import { Sidebar } from '@/components/docs/sidebar';

const GITHUB = 'https://github.com/Smaran-Prakash-Jani/vanguard-ui';

export default function DocsLayout({ children }: LayoutProps<'/'>) {
  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-(--vg-z-overlay) focus:rounded-control focus:bg-surface-3 focus:px-3 focus:py-2 focus:text-small"
      >
        Skip to content
      </a>
      <header className="sticky top-0 z-(--vg-z-sticky) border-b border-line bg-canvas/85 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-[90rem] items-center gap-3 px-4 sm:gap-6 sm:px-6">
          <MobileNav nav={NAV} />
          <Link href="/" className="flex items-center gap-2.5 rounded-control font-semibold text-ink">
            <Logo className="size-6" />
            <span className="sr-only sm:not-sr-only">Vanguard UI</span>
          </Link>
          <nav aria-label="Main" className="hidden items-center gap-1 text-small md:flex">
            <Link href="/docs" className="rounded-control px-3 py-1.5 text-ink-2 hover:bg-white/5 hover:text-ink">
              Docs
            </Link>
            <Link href="/docs/components" className="rounded-control px-3 py-1.5 text-ink-2 hover:bg-white/5 hover:text-ink">
              Components
            </Link>
            <Link href="/templates" className="rounded-control px-3 py-1.5 text-ink-2 hover:bg-white/5 hover:text-ink">
              Templates
            </Link>
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <DocsSearch nav={NAV} />
            <a
              href={GITHUB}
              className="flex size-9 items-center justify-center rounded-control text-ink-2 hover:bg-white/5 hover:text-ink"
            >
              <svg aria-hidden viewBox="0 0 24 24" className="size-5 fill-current">
                <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
              </svg>
              <span className="sr-only">Source on GitHub</span>
            </a>
          </div>
        </div>
      </header>
      <div className="mx-auto flex w-full max-w-[90rem] flex-1 gap-10 px-4 sm:px-6">
        <aside className="sticky top-14 hidden h-[calc(100dvh-3.5rem)] w-56 shrink-0 overflow-y-auto py-8 [scrollbar-width:thin] lg:block">
          <Sidebar nav={NAV} />
        </aside>
        <main id="content" className="min-w-0 flex-1 py-10 sm:py-14">
          {children}
        </main>
      </div>
    </div>
  );
}
