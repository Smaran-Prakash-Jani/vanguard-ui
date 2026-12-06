import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';

const FACTS = [
  ['URL', 'https://api.example.com/health'],
  ['Interval', 'Every minute'],
  ['Regions', 'Frankfurt, Virginia, Singapore'],
  ['Alerts', '#incidents, on-call phone'],
];

export default function SheetDemo() {
  return (
    <Sheet>
      <SheetTrigger render={<Button />}>View details</SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Checkout API</SheetTitle>
          <SheetDescription>
            <Badge tone="good" dot>
              Up for 41 days
            </Badge>
          </SheetDescription>
        </SheetHeader>
        <dl className="flex flex-col">
          {FACTS.map(([k, v]) => (
            <div key={k} className="flex flex-col gap-0.5 border-t border-line py-3">
              <dt className="text-caption text-ink-2">{k}</dt>
              <dd className="text-small break-all text-ink">{v}</dd>
            </div>
          ))}
        </dl>
        <SheetFooter>
          <SheetClose render={<Button variant="ghost" />}>Close</SheetClose>
          <Button variant="primary">Edit monitor</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
