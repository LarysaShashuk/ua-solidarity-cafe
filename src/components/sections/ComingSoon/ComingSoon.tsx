import type { ReactNode } from "react";
import { Logo } from "@/components/brand/Logo/Logo";
import { DisplayTitle } from "@/components/ui/DisplayTitle/DisplayTitle";
import "./coming-soon.css";

export interface ComingSoonProps {
  message: string;
  /** Decorative band shown above the message, e.g. `<SunflowerBanner />`. */
  banner?: ReactNode;
  className?: string;
}

/** Placeholder shown while the real pages are hidden: a banner, the logo and one line of text. */
export function ComingSoon({ message, banner, className = "" }: ComingSoonProps) {
  return (
    <section className={`coming-soon ${className}`.trim()}>
      {banner}
      <div className="coming-soon__body">
        <Logo className="coming-soon__logo" />
        <DisplayTitle as="h1" size="section" align="center">
          {message}
        </DisplayTitle>
      </div>
    </section>
  );
}
