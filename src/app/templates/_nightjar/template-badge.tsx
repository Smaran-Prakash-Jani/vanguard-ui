import Link from 'next/link';
import { CodeIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

const REPO = 'https://github.com/Smaran-Prakash-Jani/vanguard-ui/tree/main/src/app/templates';

/** Says what this page is, and links to its source. Fixed bottom-left unless `inline`. */
export function TemplateBadge({
  template,
  inline = false,
  className,
}: {
  template: 'landing' | 'auth' | 'app';
  inline?: boolean;
  className?: string;
}) {
  return (
    <aside
      aria-label="About this template"
      className={cn(
        'flex items-center gap-1 text-caption',
        inline
          ? 'flex-wrap'
          : 'glass fixed bottom-4 left-4 z-(--vg-z-sticky) rounded-full p-1 shadow-[0_8px_24px_-12px_rgb(0_0_0/0.9)]',
        className,
      )}
    >
      <Link
        href="/templates"
        className={cn('rounded-full px-3 py-1.5 text-ink-2 hover:bg-white/6 hover:text-ink', !inline && 'hidden sm:block')}
      >
        A Vanguard UI template
      </Link>
      <a href={`${REPO}/${template}`} className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-ink hover:bg-white/6">
        <CodeIcon aria-hidden className="size-3.5" />
        View source
      </a>
    </aside>
  );
}
