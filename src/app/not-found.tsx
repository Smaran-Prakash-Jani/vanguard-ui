import Link from 'next/link';
import { Backdrop } from '@/components/ui/backdrop';
import { Card } from '@/components/ui/card';

export default function NotFound() {
  return (
    <main className="relative isolate flex min-h-dvh items-center justify-center p-4">
      <Backdrop lighting="rim" fixed />
      <Card depth={2} shape="overlay" className="w-full max-w-md gap-4 p-8">
        <p className="readout text-small text-ink-2">404</p>
        <h1 className="text-title-2 font-semibold text-ink">There’s no page here</h1>
        <p className="text-body text-ink-2">
          The address may be mistyped, or the page may have moved. These are the places most people look for:
        </p>
        <ul className="flex flex-col gap-1 text-body">
          {[
            ['/', 'Home'],
            ['/docs', 'Docs'],
            ['/docs/components', 'Components'],
            ['/templates', 'Templates'],
          ].map(([href, label]) => (
            <li key={href}>
              <Link href={href!} className="text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink">
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </Card>
    </main>
  );
}
