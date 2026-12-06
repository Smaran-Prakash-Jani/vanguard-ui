import { Footer } from '@/components/blocks/footer';

export default function FooterDemo() {
  return (
    <Footer
      className="w-full"
      brand={
        <span className="flex items-center gap-2 font-semibold text-ink">
          <span aria-hidden className="size-5 rounded-[0.375rem] bg-gel/90 shadow-[inset_0_1px_0_rgb(255_255_255/0.5)]" />
          Nightjar
        </span>
      }
      blurb="Uptime monitoring and status pages for small teams."
      columns={[
        {
          title: 'Product',
          links: [
            { label: 'Monitoring', href: '#' },
            { label: 'Status pages', href: '#' },
            { label: 'On-call', href: '#' },
            { label: 'Pricing', href: '#' },
          ],
        },
        {
          title: 'Resources',
          links: [
            { label: 'Docs', href: '#' },
            { label: 'API', href: '#' },
            { label: 'Changelog', href: '#' },
          ],
        },
        {
          title: 'Company',
          links: [
            { label: 'About', href: '#' },
            { label: 'Careers', href: '#' },
            { label: 'Contact', href: '#' },
          ],
        },
      ]}
      note="Nightjar is a fictional product, made to show the Vanguard UI kit."
    />
  );
}
