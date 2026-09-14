import type { ReactNode } from "react";
import "./badge.css";

export type BadgeTone = "open" | "time";

export interface BadgeProps {
  children: ReactNode;
  tone?: BadgeTone;
  /** Show the small status dot before the label. */
  dot?: boolean;
  className?: string;
}

/** Small pill label. `open` is green, `time` is butter/orange. */
export function Badge({ children, tone = "open", dot = false, className = "" }: BadgeProps) {
  return (
    <span className={`badge badge--${tone} ${className}`.trim()}>
      {dot ? <span className="badge__dot" aria-hidden="true" /> : null}
      <span className="badge__label">{children}</span>
    </span>
  );
}
