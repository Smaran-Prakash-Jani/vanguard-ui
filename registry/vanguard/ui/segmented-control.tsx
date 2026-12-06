'use client';

import { useState } from 'react';
import { ToggleGroup } from '@base-ui/react/toggle-group';
import { Toggle } from '@base-ui/react/toggle';
import { cn, cnState } from '@/lib/utils';

export interface SegmentedControlProps extends Omit<ToggleGroup.Props, 'value' | 'defaultValue' | 'onValueChange' | 'multiple'> {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Names the group for screen readers, e.g. "Time range". */
  'aria-label': string;
}

/** Pick one of a few options. Always has exactly one selected; pressing the selected one does nothing. */
export function SegmentedControl({ value, defaultValue, onValueChange, className, ...props }: SegmentedControlProps) {
  const [inner, setInner] = useState(defaultValue ?? '');
  const current = value ?? inner;
  return (
    <ToggleGroup
      data-slot="segmented-control"
      value={[current]}
      onValueChange={(next) => {
        const picked = next[0];
        if (!picked) return; // keep one option selected
        if (value === undefined) setInner(picked);
        onValueChange?.(picked);
      }}
      className={cnState('well inline-flex w-fit items-center gap-0.5 rounded-control p-1', className)}
      {...props}
    />
  );
}

export function SegmentedControlItem({ className, ...props }: Toggle.Props) {
  return (
    <Toggle
      data-slot="segmented-control-item"
      className={cnState(
        cn(
          'inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-[0.3125rem] px-3 text-small font-medium whitespace-nowrap text-ink-2',
          'transition-[background-color,color,box-shadow] duration-(--vg-dur-press) hover:text-ink focus-ring',
          'data-pressed:bg-surface-4 data-pressed:text-ink data-pressed:shadow-[inset_0_1px_0_rgb(255_255_255/0.1)]',
          'data-disabled:pointer-events-none data-disabled:opacity-45 [&_svg]:size-4',
        ),
        className,
      )}
      {...props}
    />
  );
}
