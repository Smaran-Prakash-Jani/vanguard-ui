import { cn } from '@/lib/utils';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

export interface Question {
  question: string;
  answer: string;
}

/** Questions people ask before buying, answered plainly. */
export function FAQ({ title = 'Questions', items, className }: { title?: string; items: Question[]; className?: string }) {
  return (
    <section data-slot="faq" className={cn('@container', className)}>
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:px-6 @3xl:grid-cols-[1fr_2fr]">
        <h2 className="text-title-2 font-semibold text-ink">{title}</h2>
        <Accordion>
          {items.map((q) => (
            <AccordionItem key={q.question} value={q.question}>
              <AccordionTrigger>{q.question}</AccordionTrigger>
              <AccordionContent>{q.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
