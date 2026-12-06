import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Field, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';

export default function CardDemo() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Invite your team</CardTitle>
        <CardDescription>They’ll get alerts for the monitors they follow.</CardDescription>
      </CardHeader>
      <CardContent>
        <Field>
          <FieldLabel>Email addresses</FieldLabel>
          <Input placeholder="ana@example.com, sam@example.com" />
        </Field>
      </CardContent>
      <CardFooter className="justify-end">
        <Button variant="ghost">Skip for now</Button>
        <Button variant="primary">Send invites</Button>
      </CardFooter>
    </Card>
  );
}
