import { Field as BaseField } from '@base-ui/react/field';
import { cnState } from '@/lib/utils';

/** Groups a label, a control, a description and an error, and wires up their ids. */
export function Field({ className, ...props }: BaseField.Root.Props) {
  return <BaseField.Root data-slot="field" className={cnState('flex flex-col gap-1.5', className)} {...props} />;
}

export function FieldLabel({ className, ...props }: BaseField.Label.Props) {
  return (
    <BaseField.Label
      data-slot="field-label"
      className={cnState('text-small font-medium text-ink data-disabled:opacity-50', className)}
      {...props}
    />
  );
}

export function FieldDescription({ className, ...props }: BaseField.Description.Props) {
  return (
    <BaseField.Description data-slot="field-description" className={cnState('text-caption text-ink-2', className)} {...props} />
  );
}

export function FieldError({ className, ...props }: BaseField.Error.Props) {
  return <BaseField.Error data-slot="field-error" className={cnState('text-caption text-bad', className)} {...props} />;
}

export const FieldControl = BaseField.Control;
export const FieldValidity = BaseField.Validity;
