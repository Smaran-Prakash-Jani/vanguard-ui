import { Button } from '@/components/ui/button';
import { CTA } from '@/components/blocks/cta';

export default function CTADemo() {
  return (
    <CTA
      title="Your first monitor takes a minute."
      description="Paste a URL, choose who gets alerted, done. Free for 10 monitors."
      actions={
        <>
          <Button variant="primary" size="lg">
            Start monitoring
          </Button>
          <Button variant="ghost" size="lg">
            Talk to us
          </Button>
        </>
      }
    />
  );
}
