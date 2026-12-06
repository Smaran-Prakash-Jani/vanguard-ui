import type { ComponentProps } from 'react';
import { Input as BaseInput } from '@base-ui/react/input';
import { cn } from '@/lib/utils';
import { inputClass } from '@/components/ui/input';

/** A multi-line text input. Grows with the user's drag; inside a Field it picks up the label. */
export function Textarea({ className, rows = 4, ...props }: ComponentProps<'textarea'>) {
  return (
    <BaseInput
      data-slot="textarea"
      render={<textarea rows={rows} {...props} />}
      className={cn(inputClass, 'h-auto min-h-20 resize-y py-2 leading-5', className)}
    />
  );
}
