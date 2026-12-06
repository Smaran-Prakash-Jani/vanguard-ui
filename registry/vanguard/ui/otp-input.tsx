import { OTPField } from '@base-ui/react/otp-field';
import { cnState } from '@/lib/utils';

export interface OTPInputProps extends Omit<OTPField.Root.Props, 'length'> {
  /** Number of characters. Six by default. */
  length?: number;
  /** Put a gap after this many characters, e.g. 3 for "123 456". */
  groupAfter?: number;
}

/** A one-time code input: one box per character, paste fills them all. Label it with aria-labelledby or a <label htmlFor>. */
export function OTPInput({ length = 6, groupAfter, className, ...props }: OTPInputProps) {
  return (
    <OTPField.Root data-slot="otp-input" length={length} className={cnState('flex items-center gap-2', className)} {...props}>
      {Array.from({ length }, (_, i) => (
        <span key={i} className="contents">
          {groupAfter && i === groupAfter && <OTPField.Separator className="mx-1 h-px w-3 bg-line-strong" />}
          <OTPField.Input
            aria-label={i === 0 ? undefined : `Character ${i + 1} of ${length}`}
            className={[
              'well readout size-11 rounded-control text-center text-title-3 font-medium text-ink caret-gel outline-none',
              'transition-shadow duration-(--vg-dur-press)',
              'focus:shadow-[inset_0_1px_2px_0_rgb(0_0_0/0.6),inset_0_0_0_1px_var(--vg-gel),0_0_0_3px_var(--vg-gel-soft)]',
              'data-invalid:shadow-[inset_0_0_0_1px_var(--vg-bad)]',
            ].join(' ')}
          />
        </span>
      ))}
    </OTPField.Root>
  );
}
