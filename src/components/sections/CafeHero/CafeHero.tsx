import { ArrowRightIcon } from "@/components/ui/ArrowRightIcon/ArrowRightIcon";
import { Button } from "@/components/ui/Button/Button";
import { DisplayTitle } from "@/components/ui/DisplayTitle/DisplayTitle";
import { Eyebrow } from "@/components/ui/Eyebrow/Eyebrow";
import "./cafe-hero.css";

export interface CafeHeroProps {
  eyebrow: string;
  title: string;
  lead: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  image: { src: string; alt: string };
  className?: string;
}

/** Split hero: copy on the left, large plate illustration on the right. */
export function CafeHero({ eyebrow, title, lead, primaryCta, secondaryCta, image, className = "" }: CafeHeroProps) {
  return (
    <section className={`cafe-hero ${className}`.trim()} aria-labelledby="cafe-hero-title">
      <div className="cafe-hero__content">
        <Eyebrow className="cafe-hero__eyebrow">{eyebrow}</Eyebrow>
        <DisplayTitle as="h1" size="compact" className="cafe-hero__title">
          <span id="cafe-hero-title">{title}</span>
        </DisplayTitle>
        <p className="cafe-hero__lead">{lead}</p>
        <div className="cafe-hero__actions">
          <Button href={primaryCta.href} variant="primary" icon={<ArrowRightIcon />}>
            {primaryCta.label}
          </Button>
          <Button href={secondaryCta.href} variant="outline">
            {secondaryCta.label}
          </Button>
        </div>
      </div>
      <img className="cafe-hero__image" src={image.src} alt={image.alt} />
    </section>
  );
}
