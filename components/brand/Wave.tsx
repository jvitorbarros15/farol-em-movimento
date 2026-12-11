export function Wave({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 1440 90"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M0 90 L0 46 C200 6 380 8 560 38 C760 72 940 76 1130 40 C1250 18 1350 14 1440 30 L1440 90Z" fill="currentColor" />
    </svg>
  );
}
