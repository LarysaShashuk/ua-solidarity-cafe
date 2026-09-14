import { CheburekRow } from "@/components/sections/CheburekRow/CheburekRow";
import { InfoItem } from "@/components/sections/InfoItem/InfoItem";
import { Badge } from "@/components/ui/Badge/Badge";
import type { InfoItemContent } from "@/content/site";
import "./visit-info.css";

export interface VisitInfoProps {
  badges: { open: string; hours: string };
  items: InfoItemContent[];
  footnote: string;
  /** Draw the decorative cheburek rows above and below the card. */
  showOrnaments?: boolean;
  className?: string;
}

/** Sky-blue band holding the white "plan your visit" card. */
export function VisitInfo({ badges, items, footnote, showOrnaments = true, className = "" }: VisitInfoProps) {
  return (
    <section className={`visit-info ${className}`.trim()} aria-label="Plan your visit">
      {showOrnaments ? <CheburekRow className="visit-info__ornament" /> : null}

      <div className="visit-info__card">
        <div className="visit-info__badges">
          <Badge tone="open" dot>
            {badges.open}
          </Badge>
          <Badge tone="time">{badges.hours}</Badge>
        </div>

        <div className="visit-info__items">
          {items.map((item) => (
            <InfoItem key={item.label} label={item.label} title={item.title} text={item.text} />
          ))}
        </div>

        <hr className="visit-info__divider" />
        <p className="visit-info__footnote">{footnote}</p>
      </div>

      {showOrnaments ? <CheburekRow className="visit-info__ornament" /> : null}
    </section>
  );
}
