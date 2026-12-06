'use client';

import { Combobox, ComboboxContent, ComboboxInput, ComboboxItem, ComboboxList } from '@/components/ui/combobox';
import { Field, FieldLabel } from '@/components/ui/field';

const ZONES = [
  'Africa/Johannesburg',
  'America/New_York',
  'America/Los_Angeles',
  'America/Sao_Paulo',
  'Asia/Kolkata',
  'Asia/Singapore',
  'Asia/Tokyo',
  'Australia/Sydney',
  'Europe/Berlin',
  'Europe/London',
  'Europe/Paris',
  'Pacific/Auckland',
];

export default function ComboboxDemo() {
  return (
    <Field className="glass rounded-panel flex w-full max-w-xs flex-col gap-2 p-6">
      <FieldLabel>Time zone for reports</FieldLabel>
      <Combobox items={ZONES} defaultValue="Asia/Kolkata">
        <ComboboxInput placeholder="Search time zones" />
        <ComboboxContent emptyMessage="No time zone matches.">
          <ComboboxList>
            {(zone: string) => (
              <ComboboxItem key={zone} value={zone}>
                {zone.replace('_', ' ')}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </Field>
  );
}
