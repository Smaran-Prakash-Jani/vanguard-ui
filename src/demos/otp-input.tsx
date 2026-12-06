import { OTPInput } from '@/components/ui/otp-input';

export default function OTPInputDemo() {
  return (
    <div className="glass rounded-panel flex flex-col items-center gap-4 p-6 text-center">
      <label htmlFor="otp" className="text-small font-medium text-ink">
        Enter the code we sent to ana@example.com
      </label>
      <OTPInput id="otp" length={6} groupAfter={3} />
      <p className="text-caption text-ink-2">The code expires in 10 minutes.</p>
    </div>
  );
}
