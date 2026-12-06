import { Progress } from '@/components/ui/progress';

export default function ProgressDemo() {
  return (
    <div className="glass rounded-panel flex w-full max-w-sm flex-col gap-6 p-6">
      <Progress label="Importing monitors" value={64} />
      <Progress label="Checking from 6 regions" value={null} showValue={false} />
    </div>
  );
}
