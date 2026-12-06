import { Progress as BaseProgress } from '@base-ui/react/progress';
import { cnState } from '@/lib/utils';

export interface ProgressProps extends BaseProgress.Root.Props {
  /** Visible label. Without one, pass aria-label. */
  label?: string;
  /** Show the formatted value next to the label. */
  showValue?: boolean;
}

/** How far along a task is. Pass `value={null}` while the total is unknown. */
export function Progress({ label, showValue = true, className, ...props }: ProgressProps) {
  return (
    <BaseProgress.Root data-slot="progress" className={cnState('flex w-full flex-col gap-2', className)} {...props}>
      {(label || showValue) && (
        <div className="flex items-baseline justify-between gap-4 text-small">
          {label && <BaseProgress.Label className="text-ink">{label}</BaseProgress.Label>}
          {showValue && <BaseProgress.Value className="readout ml-auto text-ink-2" />}
        </div>
      )}
      <BaseProgress.Track className="well h-1.5 w-full overflow-hidden rounded-full">
        <BaseProgress.Indicator
          className={[
            'block h-full rounded-full bg-gel transition-[width] duration-500 ease-vg-out',
            'data-indeterminate:w-1/3 data-indeterminate:animate-[vg-indeterminate_1.4s_ease-in-out_infinite]',
          ].join(' ')}
        />
      </BaseProgress.Track>
    </BaseProgress.Root>
  );
}
