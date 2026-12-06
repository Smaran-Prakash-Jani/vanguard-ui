import { Step, Steps } from '@/components/ui/steps';

export default function StepsDemo() {
  return (
    <div className="glass rounded-panel w-full max-w-2xl p-6">
      <Steps aria-label="Setup">
        <Step index={1} title="Name your workspace" description="Acme" state="complete" />
        <Step index={2} title="Add a monitor" description="The URL to check" state="current" />
        <Step index={3} title="Invite your team" description="Who gets alerts" state="upcoming" />
      </Steps>
    </div>
  );
}
