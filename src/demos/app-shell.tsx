import { ActivityIcon, BellIcon, LayoutDashboardIcon, SettingsIcon, SirenIcon } from 'lucide-react';
import { AppShell } from '@/components/blocks/app-shell';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { SidebarHeader, SidebarItem, SidebarSection } from '@/components/ui/sidebar';
import { Stat } from '@/components/ui/stat';

export default function AppShellDemo() {
  return (
    <div className="h-[34rem] w-full">
      <AppShell
        contained
        brand={<span className="font-semibold text-ink">Acme</span>}
        sidebar={
          <>
            <SidebarHeader>
              <span aria-hidden className="size-6 rounded-[0.4rem] bg-gel/90 shadow-[inset_0_1px_0_rgb(255_255_255/0.5)]" />
              <span className="font-semibold text-ink">Acme</span>
            </SidebarHeader>
            <SidebarSection label="Workspace">
              <SidebarItem href="#" active>
                <LayoutDashboardIcon />
                Dashboard
              </SidebarItem>
              <SidebarItem href="#">
                <ActivityIcon />
                Monitors
              </SidebarItem>
              <SidebarItem href="#">
                <SirenIcon />
                Incidents
              </SidebarItem>
              <SidebarItem href="#">
                <BellIcon />
                Alert rules
              </SidebarItem>
              <SidebarItem href="#">
                <SettingsIcon />
                Settings
              </SidebarItem>
            </SidebarSection>
          </>
        }
      >
        <Card>
          <CardHeader>
            <CardTitle>Dashboard</CardTitle>
            <CardDescription>All 24 monitors are up.</CardDescription>
          </CardHeader>
          <div className="grid gap-6 sm:grid-cols-3">
            <Stat label="Uptime, 30 days" value="99.97%" />
            <Stat label="p95 response" value="184 ms" />
            <Stat label="Open incidents" value="0" />
          </div>
        </Card>
      </AppShell>
    </div>
  );
}
