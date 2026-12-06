import { SegmentedControl, SegmentedControlItem } from '@/components/ui/segmented-control';

export default function SegmentedControlDemo() {
  return (
    <SegmentedControl aria-label="Time range" defaultValue="24h">
      <SegmentedControlItem value="1h">1 hour</SegmentedControlItem>
      <SegmentedControlItem value="24h">24 hours</SegmentedControlItem>
      <SegmentedControlItem value="7d">7 days</SegmentedControlItem>
      <SegmentedControlItem value="30d">30 days</SegmentedControlItem>
    </SegmentedControl>
  );
}
