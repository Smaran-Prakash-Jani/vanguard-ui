import { Testimonials } from '@/components/blocks/testimonials';

export default function TestimonialsDemo() {
  return (
    <Testimonials
      items={[
        {
          quote:
            'We used to hear about outages from support tickets. Now the on-call phone rings first, and it only rings when something is actually broken.',
          name: 'Mei Tanaka',
          role: 'Head of Platform, a 40-person payments startup',
        },
        {
          quote: 'Setting up the status page took less time than writing the first incident update.',
          name: 'Kofi Mensah',
          role: 'CTO, a logistics API',
        },
        {
          quote: 'Two regions having to agree cut our false alarms to almost none.',
          name: 'Priya Shah',
          role: 'SRE, an online learning platform',
        },
      ]}
    />
  );
}
