import { FAQ } from '@/components/blocks/faq';

export default function FAQDemo() {
  return (
    <FAQ
      items={[
        {
          question: 'How is a monitor marked down?',
          answer:
            'When two of the regions checking it see failures in a row, by default three. You can change both numbers per monitor.',
        },
        {
          question: 'Do you check from my country?',
          answer:
            'Checks run from Frankfurt, London, Virginia, São Paulo, Mumbai and Singapore. You choose which ones each monitor uses.',
        },
        {
          question: 'What happens when I go over 10 monitors on Free?',
          answer: 'Nothing breaks. New monitors are saved but paused until you remove one or upgrade.',
        },
        {
          question: 'Can I cancel any time?',
          answer: 'Yes. You keep paid features until the end of the billing period, then drop to Free. Your history stays.',
        },
      ]}
    />
  );
}
