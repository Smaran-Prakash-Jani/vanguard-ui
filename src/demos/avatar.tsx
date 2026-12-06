import { Avatar, AvatarGroup } from '@/components/ui/avatar';

export default function AvatarDemo() {
  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex items-center gap-3">
        <Avatar name="Ana Ruiz" size="sm" />
        <Avatar name="Kofi Mensah" />
        <Avatar name="Mei Tanaka" size="lg" />
      </div>
      <AvatarGroup>
        <Avatar name="Ana Ruiz" />
        <Avatar name="Kofi Mensah" />
        <Avatar name="Mei Tanaka" />
        <Avatar name="Priya Shah" />
      </AvatarGroup>
    </div>
  );
}
