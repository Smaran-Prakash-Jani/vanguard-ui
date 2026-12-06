'use client';

import { useEffect, useState } from 'react';
import { CheckIcon, CopyIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

export function CopyButton({ value, label = 'Copy code', className }: { value: string; label?: string; className?: string }) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 1600);
    return () => clearTimeout(t);
  }, [copied]);
  return (
    <button
      type="button"
      onClick={() => navigator.clipboard.writeText(value).then(() => setCopied(true))}
      className={cn(
        'flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-[0.5rem] text-ink-2 transition-colors hover:bg-white/8 hover:text-ink focus-ring',
        className,
      )}
    >
      <span className="sr-only" aria-live="polite">
        {copied ? 'Copied' : label}
      </span>
      {copied ? <CheckIcon aria-hidden className="size-4 text-good" /> : <CopyIcon aria-hidden className="size-4" />}
    </button>
  );
}
