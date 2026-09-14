import type { ElementType, ReactNode } from "react";
import "./display-title.css";

export type DisplayTitleSize = "hero" | "section" | "compact";

export interface DisplayTitleProps {
  children: ReactNode;
  /** `hero` = home headline, `compact` = café hero, `section` = h2 in content sections. */
  size?: DisplayTitleSize;
  align?: "start" | "center";
  as?: ElementType;
  className?: string;
}

/** Uppercase deep-red display heading with the signature soft shadow. */
export function DisplayTitle({
  children,
  size = "section",
  align = "start",
  as: Tag = "h2",
  className = "",
}: DisplayTitleProps) {
  return (
    <Tag className={`display-title display-title--${size} display-title--${align} ${className}`.trim()}>
      {children}
    </Tag>
  );
}
