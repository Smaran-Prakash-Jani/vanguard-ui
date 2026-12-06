'use client';

import { Button } from '@/components/ui/button';
import { Field, FieldDescription, FieldError, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';

export default function FieldDemo() {
  return (
    <form className="glass rounded-panel flex w-full max-w-sm flex-col gap-5 p-6" onSubmit={(e) => e.preventDefault()}>
      <Field
        name="url"
        validationMode="onBlur"
        validate={(value) => {
          const v = String(value ?? '');
          if (!v) return 'Enter the address to check.';
          if (!/^https?:\/\/\S+\.\S+/.test(v)) return 'Start with http:// or https://, like https://api.example.com.';
          return null;
        }}
      >
        <FieldLabel>URL to check</FieldLabel>
        <Input placeholder="https://api.example.com/health" />
        <FieldDescription>We send a GET request and expect a 2xx response.</FieldDescription>
        <FieldError />
      </Field>
      <Button variant="primary" type="submit">
        Add monitor
      </Button>
    </form>
  );
}
