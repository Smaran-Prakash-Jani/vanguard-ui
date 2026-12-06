import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const ITEMS = [
  {
    q: 'Where do checks run from?',
    a: 'Six regions: Frankfurt, London, Virginia, São Paulo, Mumbai and Singapore. A monitor is only marked down when two regions agree.',
  },
  {
    q: 'Will you alert me at 3 a.m. for a blip?',
    a: 'Only if you want us to. By default we wait for three failed checks in a row before paging anyone.',
  },
  { q: 'Can I show a status page to customers?', a: 'Yes. Every workspace gets one, and it can live on your own domain.' },
];

export default function AccordionDemo() {
  return (
    <Accordion className="glass rounded-panel w-full max-w-lg px-5 py-1">
      {ITEMS.map((i) => (
        <AccordionItem key={i.q} value={i.q}>
          <AccordionTrigger>{i.q}</AccordionTrigger>
          <AccordionContent>{i.a}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
