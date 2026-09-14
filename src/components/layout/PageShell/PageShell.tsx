import type { ReactNode } from "react";
import "./page-shell.css";

export interface PageShellProps {
  children: ReactNode;
  className?: string;
}

/** Centred 1728px column with the vertical rhythm between header, sections and footer. */
export function PageShell({ children, className = "" }: PageShellProps) {
  return <div className={`page-shell ${className}`.trim()}>{children}</div>;
}
