import Link from 'next/link';
import { Backdrop } from '@/components/ui/backdrop';
import { NightjarLogo } from '../_nightjar/logo';
import { TemplateBadge } from '../_nightjar/template-badge';

export default function AuthLayout({ children }: LayoutProps<'/templates/auth'>) {
  return (
    <div className="relative isolate flex min-h-dvh flex-col">
      <Backdrop lighting="key" fixed intensity={1.15} />
      <header className="flex h-16 items-center px-4 sm:px-6">
        <Link href="/templates/landing" className="rounded-control focus-ring">
          <NightjarLogo />
          <span className="sr-only">, back to the home page</span>
        </Link>
      </header>
      <main className="flex flex-1 items-start justify-center px-4 pt-6 pb-24 sm:items-center sm:pt-0">{children}</main>
      <TemplateBadge template="auth" />
    </div>
  );
}
