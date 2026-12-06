import type { ComponentProps } from 'react';
import { CheckIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

/** Progress through a fixed sequence, like onboarding. Numbers are used because the order matters. */
export function Steps({ className, ...props }: ComponentProps<'ol'>) {
  return <ol data-slot="steps" className={cn('flex w-full gap-2 sm:gap-4', className)} {...props} />;
}

export interface StepProps extends Omit<ComponentProps<'li'>, 'title'> {
  index: number;
  title: string;
  description?: string;
  state: 'complete' | 'current' | 'upcoming';
}

export function Step({ index, title, description, state, className, ...props }: StepProps) {
  return (
    <li
      data-slot="step"
      data-state={state}
      aria-current={state === 'current' ? 'step' : undefined}
      className={cn('flex min-w-0 flex-1 flex-col gap-2', className)}
      {...props}
    >
      <span
        aria-hidden
        className={cn(
          'h-0.5 w-full rounded-full transition-colors duration-(--vg-dur-pop)',
          state === 'upcoming' ? 'bg-line-strong' : 'bg-gel',
        )}
      />
      <span className="flex items-center gap-2">
        <span
          aria-hidden
          className={cn(
            'readout flex size-5 shrink-0 items-center justify-center rounded-full text-caption font-semibold',
            state === 'complete' && 'bg-gel text-gel-ink',
            state === 'current' && 'text-gel shadow-[inset_0_0_0_1.5px_var(--vg-gel)]',
            state === 'upcoming' && 'text-ink-3 shadow-[inset_0_0_0_1px_var(--vg-line-strong)]',
          )}
        >
          {state === 'complete' ? <CheckIcon className="size-3" strokeWidth={3} /> : index}
        </span>
        <span className={cn('truncate text-small font-medium', state === 'upcoming' ? 'text-ink-2' : 'text-ink')}>
          <span className="sr-only">
            Step {index}
            {state === 'complete' ? ', done' : state === 'current' ? ', current' : ''}:{' '}
          </span>
          {title}
        </span>
      </span>
      {description && <span className="hidden pl-7 text-caption text-ink-2 sm:block">{description}</span>}
    </li>
  );
}
