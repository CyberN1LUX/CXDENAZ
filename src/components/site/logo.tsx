import { cn } from "@/lib/utils";

// The CXDENAZ mark in a 200-unit box: a cobalt hexagon badge with a white
// terminal chevron, cyan underscore and online green status dot.
export const LOGO = {
  viewBox: "0 0 200 200",
  hex: "M100 12 176 56v88l-76 44-76-44V56Z",
  chevron: "M64 68l36 32-36 32",
  underscore: "M112 134h30",
  dot: { cx: 138, cy: 66, r: 13 },
} as const;

export function LogoMark({
  size = 36,
  follow: _follow = false,
  className,
  title,
}: {
  size?: number;
  /** Kept for API compatibility; the new terminal-hex mark is static. */
  follow?: boolean;
  className?: string;
  title?: string;
}) {
  return (
    <svg
      className={cn("cx-logo", className)}
      width={size}
      height={size}
      viewBox={LOGO.viewBox}
      fill="none"
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <path d={LOGO.hex} fill="#2233FF" stroke="#2233FF" strokeWidth="12" strokeLinejoin="round" />
      <path d={LOGO.chevron} fill="none" stroke="#FFFFFF" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" />
      <path d={LOGO.underscore} stroke="#12D0FF" strokeWidth="18" strokeLinecap="round" />
      <circle cx={LOGO.dot.cx} cy={LOGO.dot.cy} r={LOGO.dot.r} fill="#41EF96" />
    </svg>
  );
}

export function Wordmark({ className }: { className?: string }) {
  return <span className={cn("font-display font-extrabold tracking-[-0.01em]", className)}>CXDENAZ</span>;
}
