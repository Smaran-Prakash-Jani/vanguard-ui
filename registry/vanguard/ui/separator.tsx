import { Separator as BaseSeparator } from '@base-ui/react/separator';
import { cnState } from '@/lib/utils';

/** A hairline between groups of content. Vertical separators need a height from their parent. */
export function Separator({ className, orientation = 'horizontal', ...props }: BaseSeparator.Props) {
  return (
    <BaseSeparator
      data-slot="separator"
      orientation={orientation}
      className={cnState(orientation === 'vertical' ? 'w-px self-stretch bg-line' : 'h-px w-full bg-line', className)}
      {...props}
    />
  );
}
