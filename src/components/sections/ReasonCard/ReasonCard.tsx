import "./reason-card.css";

export interface ReasonCardProps {
  title: string;
  text: string;
  /** Put the description first and the title second. */
  reverse?: boolean;
  className?: string;
}

/** Cream two-column card: big uppercase title beside a short description. */
export function ReasonCard({ title, text, reverse = false, className = "" }: ReasonCardProps) {
  return (
    <article className={`reason-card ${reverse ? "reason-card--reverse" : ""} ${className}`.trim()}>
      <h3 className="reason-card__title">{title}</h3>
      <p className="reason-card__text">{text}</p>
    </article>
  );
}
