import { Button } from '@/components/ui/button';
import { Field, FieldDescription, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { SettingsSection } from '@/components/blocks/settings-section';

export default function SettingsSectionDemo() {
  return (
    <div className="flex w-full max-w-4xl flex-col gap-10">
      <SettingsSection
        title="Workspace"
        description="How your workspace appears to your team and on your status page."
        footer={<Button variant="primary">Save changes</Button>}
      >
        <Field>
          <FieldLabel>Workspace name</FieldLabel>
          <Input defaultValue="Acme" />
        </Field>
        <Field>
          <FieldLabel>Status page address</FieldLabel>
          <Input defaultValue="status.acme.example" />
          <FieldDescription>Point a CNAME record at status.nightjar.example.</FieldDescription>
        </Field>
      </SettingsSection>
      <SettingsSection
        tone="danger"
        title="Delete workspace"
        description="Deletes every monitor, incident and status page. This can’t be undone."
      >
        <div className="flex items-center justify-between gap-4">
          <p className="text-small text-ink-2">24 monitors and 90 days of history will be deleted.</p>
          <Button variant="danger">Delete workspace</Button>
        </div>
      </SettingsSection>
    </div>
  );
}
