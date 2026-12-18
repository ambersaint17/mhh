export function Mark({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#2F5BFF" />
      <path d="M12 52 27 12h10l15 40h-9L32 22 21 52z" fill="#F1EEE7" />
      <rect x="22" y="40" width="20" height="6" fill="#F1EEE7" />
      <rect x="41" y="47" width="6" height="6" fill="#8FE3D4" />
    </svg>
  );
}
export const Arrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);
