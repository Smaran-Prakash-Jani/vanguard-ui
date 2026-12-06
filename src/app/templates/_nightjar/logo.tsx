import { cn } from '@/lib/utils';

/** Nightjar: a fictional uptime product. A crescent, for something that watches at night. */
export function NightjarMark({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={cn('size-6', className)}>
      <rect width="24" height="24" rx="6.5" fill="#1d1d20" />
      <rect x="0.5" y="0.5" width="23" height="23" rx="6" fill="none" stroke="rgb(255 255 255 / 0.16)" />
      <path d="M15.6 5.4a7 7 0 1 0 3 12.1 5.6 5.6 0 0 1-3-12.1Z" fill="var(--vg-gel)" />
    </svg>
  );
}

export function NightjarLogo({ className }: { className?: string }) {
  return (
    <span className={cn('flex items-center gap-2 font-semibold tracking-tight text-ink', className)}>
      <NightjarMark />
      Nightjar
    </span>
  );
}
