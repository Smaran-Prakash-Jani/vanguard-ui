import { Input as BaseInput } from '@base-ui/react/input';
import { cn, cnState } from '@/lib/utils';

export const inputClass = cn(
  'well h-9 w-full min-w-0 rounded-control px-3 text-small text-ink placeholder:text-ink-3',
  'transition-shadow duration-(--vg-dur-press) outline-none',
  'focus-visible:shadow-[inset_0_1px_2px_0_rgb(0_0_0/0.6),inset_0_0_0_1px_var(--vg-gel),0_0_0_3px_var(--vg-gel-soft)]',
  'data-invalid:shadow-[inset_0_1px_2px_0_rgb(0_0_0/0.6),inset_0_0_0_1px_var(--vg-bad)]',
  'data-disabled:cursor-not-allowed data-disabled:opacity-50',
  'file:mr-3 file:border-0 file:bg-transparent file:text-small file:font-medium file:text-ink',
);

export type InputProps = BaseInput.Props;

/** A text input. Inside a Field it picks up the label, description and validation state. */
export function Input({ className, ...props }: InputProps) {
  return <BaseInput data-slot="input" className={cnState(inputClass, className)} {...props} />;
}
