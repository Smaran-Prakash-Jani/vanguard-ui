import { MoreHorizontalIcon, PauseIcon, PencilIcon, RotateCwIcon, Trash2Icon } from 'lucide-react';
import { IconButton } from '@/components/ui/button';
import {
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuShortcut,
  MenuTrigger,
} from '@/components/ui/menu';

export default function MenuDemo() {
  return (
    <Menu>
      <MenuTrigger render={<IconButton aria-label="Monitor actions" variant="secondary" />}>
        <MoreHorizontalIcon />
      </MenuTrigger>
      <MenuContent className="w-60">
        <MenuItem>
          <RotateCwIcon />
          Check now
          <MenuShortcut>R</MenuShortcut>
        </MenuItem>
        <MenuItem>
          <PencilIcon />
          Rename
        </MenuItem>
        <MenuItem>
          <PauseIcon />
          Pause
          <MenuShortcut>P</MenuShortcut>
        </MenuItem>
        <MenuSeparator />
        <MenuCheckboxItem defaultChecked>Show on status page</MenuCheckboxItem>
        <MenuSeparator />
        <MenuGroup>
          <MenuGroupLabel>Alert after</MenuGroupLabel>
          <MenuRadioGroup defaultValue="3">
            <MenuRadioItem value="1">1 failed check</MenuRadioItem>
            <MenuRadioItem value="3">3 failed checks</MenuRadioItem>
            <MenuRadioItem value="5">5 failed checks</MenuRadioItem>
          </MenuRadioGroup>
        </MenuGroup>
        <MenuSeparator />
        <MenuItem variant="danger">
          <Trash2Icon />
          Delete monitor
        </MenuItem>
      </MenuContent>
    </Menu>
  );
}
