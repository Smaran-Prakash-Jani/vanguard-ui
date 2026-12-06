import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Field, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';

export default function DialogDemo() {
  return (
    <Dialog>
      <DialogTrigger render={<Button />}>Rename monitor</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Rename monitor</DialogTitle>
          <DialogDescription>The new name shows on your dashboard, alerts and status page.</DialogDescription>
        </DialogHeader>
        <Field>
          <FieldLabel>Name</FieldLabel>
          <Input defaultValue="Checkout API" />
        </Field>
        <DialogFooter>
          <DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose>
          <DialogClose render={<Button variant="primary" />}>Save name</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
