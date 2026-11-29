/** Formerly pulled its child toward the pointer. Kept as a plain wrapper so buttons stay put. */
export function Magnetic({ children, className }: { children: React.ReactNode; strength?: number; className?: string }) {
  return <div className={className ?? "inline-block"}>{children}</div>;
}
