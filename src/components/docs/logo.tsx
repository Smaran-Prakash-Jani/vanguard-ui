/** The mark: a glass tile with a lit top edge and a gel rim light on its right side. */
export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className}>
      <rect x="2.5" y="3.5" width="19" height="17" rx="4" fill="currentColor" fillOpacity=".1" />
      <rect x="2.5" y="3.5" width="19" height="17" rx="4" fill="none" stroke="currentColor" strokeOpacity=".18" />
      <path d="M7 3.6h10" stroke="currentColor" strokeOpacity=".85" strokeLinecap="round" />
      <rect x="18" y="7" width="1.75" height="10" rx=".875" fill="var(--vg-gel)" />
    </svg>
  );
}
