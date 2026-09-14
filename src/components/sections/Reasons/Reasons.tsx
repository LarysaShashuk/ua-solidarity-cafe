import { ReasonCard } from "@/components/sections/ReasonCard/ReasonCard";
import { SectionHeading } from "@/components/sections/SectionHeading/SectionHeading";
import type { ReasonContent } from "@/content/site";
import "./reasons.css";

export interface ReasonsProps {
  eyebrow: string;
  title: string;
  image: { src: string; alt: string };
  left: ReasonContent[];
  right: ReasonContent[];
  /** Decorative illustration pinned to the top-right corner of the section. */
  ornament?: { src: string; width: number; height: number };
  className?: string;
}

/** "What to expect": two stacks of reason cards flanking a plate illustration. */
export function Reasons({ eyebrow, title, image, left, right, ornament, className = "" }: ReasonsProps) {
  return (
    <section className={`reasons ${className}`.trim()} aria-labelledby="reasons-title">
      {ornament ? (
        <img
          className="reasons__ornament"
          src={ornament.src}
          alt=""
          width={ornament.width}
          height={ornament.height}
          aria-hidden="true"
        />
      ) : null}

      <SectionHeading eyebrow={eyebrow} title={title} id="reasons-title" />

      <div className="reasons__grid">
        <div className="reasons__column">
          {left.map((reason) => (
            <ReasonCard key={reason.title} {...reason} />
          ))}
        </div>
        <img className="reasons__image" src={image.src} alt={image.alt} />
        <div className="reasons__column">
          {right.map((reason) => (
            <ReasonCard key={reason.title} {...reason} />
          ))}
        </div>
      </div>
    </section>
  );
}
