import { ActivityIcon, BellIcon, LayoutDashboardIcon, SettingsIcon, SirenIcon } from 'lucide-react';
import { Avatar } from '@/components/ui/avatar';
import { Sidebar, SidebarFooter, SidebarHeader, SidebarItem, SidebarSection } from '@/components/ui/sidebar';

export default function SidebarDemo() {
  return (
    <Sidebar className="h-[26rem]">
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
      </SidebarSection>
      <SidebarFooter>
        <SidebarItem href="#">
          <SettingsIcon />
          Settings
        </SidebarItem>
        <div className="flex items-center gap-2.5 px-2.5 py-1.5">
          <Avatar name="Ana Ruiz" size="sm" />
          <span className="truncate text-ink-2">Ana Ruiz</span>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
