'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSyncExternalStore } from 'react';
import type { NavGroup } from './nav';
import { cn } from '@/lib/utils';

const subscribeHash = (cb: () => void) => {
  window.addEventListener('hashchange', cb);
  return () => window.removeEventListener('hashchange', cb);
};

export function Sidebar({ nav, onNavigate }: { nav: NavGroup[]; onNavigate?: () => void }) {
  const pathname = usePathname();
  const hash = useSyncExternalStore(
    subscribeHash,
    () => window.location.hash,
    () => '',
  );
  return (
    <nav aria-label="Documentation" className="flex flex-col gap-7 text-small">
      {nav.map((group) => (
        <div key={group.title} className="flex flex-col gap-0.5">
          <h2 className="px-3 pb-1.5 text-caption font-semibold text-ink-3">{group.title}</h2>
          {group.items.map((item) => {
            const [path, anchor] = item.href.split('#');
            const active = pathname === path && (anchor ? hash === `#${anchor}` : true);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onNavigate}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'relative rounded-control px-3 py-1.5 text-ink-2 transition-colors hover:bg-white/5 hover:text-ink',
                  active &&
                    'text-ink before:absolute before:inset-y-2 before:-left-px before:w-0.5 before:rounded-full before:bg-gel',
                )}
              >
                {item.title}
              </Link>
            );
          })}
        </div>
      ))}
    </nav>
  );
}
