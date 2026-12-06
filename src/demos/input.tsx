import { Field, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';

export default function InputDemo() {
  return (
    <div className="glass rounded-panel flex w-full max-w-sm flex-col gap-5 p-6">
      <Field>
        <FieldLabel>Monitor name</FieldLabel>
        <Input defaultValue="Checkout API" />
      </Field>
      <Field disabled>
        <FieldLabel>Workspace URL</FieldLabel>
        <Input defaultValue="acme.example.com" />
      </Field>
    </div>
  );
}
