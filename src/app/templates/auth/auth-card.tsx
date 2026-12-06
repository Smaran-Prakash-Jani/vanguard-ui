import type { ReactNode } from 'react';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';

/** The glass card every auth screen sits in. */
export function AuthCard({
  title,
  description,
  children,
  footer,
  className,
}: {
  title: string;
  description?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn('flex w-full max-w-[26rem] flex-col gap-5', className)}>
      <Card depth={2} shape="overlay" className="gap-6 p-6 sm:p-8">
        <div className="flex flex-col gap-1.5">
          <h1 className="text-title-3 font-semibold text-ink">{title}</h1>
          {description && <p className="text-small text-ink-2">{description}</p>}
        </div>
        {children}
      </Card>
      {footer && <div className="text-center text-small text-ink-2">{footer}</div>}
    </div>
  );
}

export function Divider({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-center gap-3 text-caption text-ink-2">
      <span aria-hidden className="h-px flex-1 bg-line-strong" />
      {children}
      <span aria-hidden className="h-px flex-1 bg-line-strong" />
    </div>
  );
}

export const linkClass =
  'rounded-[0.25rem] text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink focus-ring';

export function GitHubIcon() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="fill-current">
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
