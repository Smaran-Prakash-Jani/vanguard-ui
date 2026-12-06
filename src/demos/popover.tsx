import { BellOffIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Popover, PopoverClose, PopoverContent, PopoverDescription, PopoverTitle, PopoverTrigger } from '@/components/ui/popover';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';

export default function PopoverDemo() {
  return (
    <Popover>
      <PopoverTrigger render={<Button />}>
        <BellOffIcon />
        Snooze alerts
      </PopoverTrigger>
      <PopoverContent className="flex w-72 flex-col gap-4">
        <div className="flex flex-col gap-1">
          <PopoverTitle>Snooze alerts</PopoverTitle>
          <PopoverDescription>Checks keep running; nobody is paged.</PopoverDescription>
        </div>
        <RadioGroup aria-label="Snooze for" defaultValue="1h" className="gap-2">
          {['30 minutes', '1 hour', 'Until tomorrow 9:00'].map((label, i) => (
            <label key={label} className="flex items-center gap-3 text-small text-ink">
              <RadioGroupItem value={['30m', '1h', 'tomorrow'][i]!} />
              {label}
            </label>
          ))}
        </RadioGroup>
        <PopoverClose render={<Button variant="primary" size="sm" />}>Snooze</PopoverClose>
      </PopoverContent>
    </Popover>
  );
}
