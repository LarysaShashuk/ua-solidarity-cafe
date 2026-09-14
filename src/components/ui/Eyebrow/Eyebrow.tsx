import type { ElementType, ReactNode } from "react";
import "./eyebrow.css";

export interface EyebrowProps {
  children: ReactNode;
  /** Text alignment; the home hero centres it. */
  align?: "start" | "center";
  as?: ElementType;
  className?: string;
}

/** Wide-tracked orange label that opens every section. */
export function Eyebrow({ children, align = "start", as: Tag = "p", className = "" }: EyebrowProps) {
  return <Tag className={`eyebrow eyebrow--${align} ${className}`.trim()}>{children}</Tag>;
}
