import { DisplayTitle } from "@/components/ui/DisplayTitle/DisplayTitle";
import { Eyebrow } from "@/components/ui/Eyebrow/Eyebrow";
import "./section-heading.css";

export interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  id?: string;
  className?: string;
}

/** Eyebrow + display title pair that opens the content sections. */
export function SectionHeading({ eyebrow, title, id, className = "" }: SectionHeadingProps) {
  return (
    <div className={`section-heading ${className}`.trim()}>
      <Eyebrow className="section-heading__eyebrow">{eyebrow}</Eyebrow>
      <DisplayTitle as="h2" size="section" className="section-heading__title">
        <span id={id}>{title}</span>
      </DisplayTitle>
    </div>
  );
}
