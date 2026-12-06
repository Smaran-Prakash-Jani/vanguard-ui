import { Field, FieldLabel } from '@/components/ui/field';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectGroupLabel,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const REGIONS = [
  {
    group: 'Europe',
    items: [
      { label: 'Frankfurt', value: 'fra' },
      { label: 'London', value: 'lhr' },
    ],
  },
  {
    group: 'Americas',
    items: [
      { label: 'Virginia', value: 'iad' },
      { label: 'São Paulo', value: 'gru' },
    ],
  },
  {
    group: 'Asia Pacific',
    items: [
      { label: 'Mumbai', value: 'bom' },
      { label: 'Singapore', value: 'sin' },
      { label: 'Sydney', value: 'syd' },
    ],
  },
];

export default function SelectDemo() {
  return (
    <Field className="glass rounded-panel flex w-full max-w-xs flex-col gap-2 p-6">
      <FieldLabel nativeLabel={false} render={<div />}>
        Primary region
      </FieldLabel>
      <Select items={REGIONS.flatMap((r) => r.items)} defaultValue="fra">
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {REGIONS.map((r) => (
            <SelectGroup key={r.group}>
              <SelectGroupLabel>{r.group}</SelectGroupLabel>
              {r.items.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectGroup>
          ))}
        </SelectContent>
      </Select>
    </Field>
  );
}
