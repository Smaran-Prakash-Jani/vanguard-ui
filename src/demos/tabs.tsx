import { Tabs, TabsList, TabsPanel, TabsTab } from '@/components/ui/tabs';

export default function TabsDemo() {
  return (
    <Tabs defaultValue="overview" className="glass rounded-panel flex w-full max-w-md flex-col gap-4 p-5">
      <TabsList>
        <TabsTab value="overview">Overview</TabsTab>
        <TabsTab value="checks">Checks</TabsTab>
        <TabsTab value="alerts">Alerts</TabsTab>
      </TabsList>
      <TabsPanel value="overview" className="text-small text-ink-2">
        Up for 41 days. Last checked 12 seconds ago from Frankfurt.
      </TabsPanel>
      <TabsPanel value="checks" className="text-small text-ink-2">
        2,880 checks in the last 24 hours. 2 were slower than 1 second.
      </TabsPanel>
      <TabsPanel value="alerts" className="text-small text-ink-2">
        Alerts go to #incidents in Slack and to the on-call phone.
      </TabsPanel>
    </Tabs>
  );
}
