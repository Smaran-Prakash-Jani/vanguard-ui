import { Accordion as BaseAccordion } from '@base-ui/react/accordion';
import { ChevronDownIcon } from 'lucide-react';
import { cnState } from '@/lib/utils';

/** Sections that expand in place. Pass `multiple` to let more than one stay open. */
export function Accordion({ className, ...props }: BaseAccordion.Root.Props) {
  return <BaseAccordion.Root data-slot="accordion" className={cnState('flex w-full flex-col', className)} {...props} />;
}

export function AccordionItem({ className, ...props }: BaseAccordion.Item.Props) {
  return <BaseAccordion.Item data-slot="accordion-item" className={cnState('border-b border-line', className)} {...props} />;
}

export function AccordionTrigger({ className, children, ...props }: BaseAccordion.Trigger.Props) {
  return (
    <BaseAccordion.Header className="flex">
      <BaseAccordion.Trigger
        data-slot="accordion-trigger"
        className={cnState(
          [
            'group flex flex-1 cursor-pointer items-center justify-between gap-4 rounded-control py-4 text-left text-body font-medium text-ink',
            'transition-colors hover:text-white focus-ring',
          ],
          className,
        )}
        {...props}
      >
        {children}
        <ChevronDownIcon
          aria-hidden
          className="size-4 shrink-0 text-ink-2 transition-transform duration-(--vg-dur-pop) ease-vg-out group-data-panel-open:rotate-180"
        />
      </BaseAccordion.Trigger>
    </BaseAccordion.Header>
  );
}

export function AccordionContent({ className, children, ...props }: BaseAccordion.Panel.Props) {
  return (
    <BaseAccordion.Panel
      data-slot="accordion-content"
      className={cnState(
        'h-(--accordion-panel-height) overflow-hidden transition-[height] duration-(--vg-dur-pop) ease-vg-out data-ending-style:h-0 data-starting-style:h-0',
        className,
      )}
      {...props}
    >
      <div className="pb-4 text-body text-ink-2">{children}</div>
    </BaseAccordion.Panel>
  );
}
