import { Slider as BaseSlider } from '@base-ui/react/slider';
import { cnState } from '@/lib/utils';

/** A slider. Pass an array to `defaultValue` or `value` for a range with two thumbs. */
export function Slider({ className, defaultValue, value, ...props }: BaseSlider.Root.Props) {
  const current = value ?? defaultValue;
  const thumbs = Array.isArray(current) ? current.length : 1;
  return (
    <BaseSlider.Root
      data-slot="slider"
      defaultValue={defaultValue}
      value={value}
      className={cnState('w-full data-disabled:opacity-45', className)}
      {...props}
    >
      <BaseSlider.Control className="flex h-5 w-full cursor-pointer touch-none items-center select-none">
        <BaseSlider.Track className="well relative h-1.5 w-full rounded-full">
          <BaseSlider.Indicator className="rounded-full bg-gel" />
          {Array.from({ length: thumbs }, (_, i) => (
            <BaseSlider.Thumb
              key={i}
              index={thumbs > 1 ? i : undefined}
              className={cnState(
                [
                  'size-4 rounded-full bg-ink shadow-[0_1px_3px_rgb(0_0_0/0.6),inset_0_-1px_0_rgb(0_0_0/0.15)]',
                  'transition-[scale] duration-(--vg-dur-press) data-dragging:scale-110',
                  'has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-gel',
                ],
                undefined,
              )}
            />
          ))}
        </BaseSlider.Track>
      </BaseSlider.Control>
    </BaseSlider.Root>
  );
}
