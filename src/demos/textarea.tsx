import { Field, FieldDescription, FieldLabel } from '@/components/ui/field';
import { Textarea } from '@/components/ui/textarea';

export default function TextareaDemo() {
  return (
    <Field className="glass rounded-panel flex w-full max-w-md flex-col gap-2 p-6">
      <FieldLabel>Incident update</FieldLabel>
      <Textarea placeholder="What happened, what you’re doing, and when you’ll post next." />
      <FieldDescription>Posted to your status page and sent to subscribers.</FieldDescription>
    </Field>
  );
}
