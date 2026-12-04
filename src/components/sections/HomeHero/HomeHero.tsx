import type { ReactNode } from "react";
import { ArrowRightIcon } from "@/components/ui/ArrowRightIcon/ArrowRightIcon";
import { Button } from "@/components/ui/Button/Button";
import { DisplayTitle } from "@/components/ui/DisplayTitle/DisplayTitle";
import { Eyebrow } from "@/components/ui/Eyebrow/Eyebrow";
import "./home-hero.css";

export interface HomeHeroProps {
  eyebrow?: string;
  title: string;
  lead?: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  /** Decorative layer rendered behind the card, e.g. `<ProduceScatter />`. */
  decoration?: ReactNode;
  className?: string;
}

/** Centred cream hero card for the home page. */
export function HomeHero({ eyebrow, title, lead, primaryCta, secondaryCta, decoration, className = "" }: HomeHeroProps) {
  return (
    <section className={`home-hero ${className}`.trim()} aria-labelledby="home-hero-title">
      {decoration}
      <div className="home-hero__inner">
        <div className="home-hero__card">
          {eyebrow && (
            <Eyebrow align="center" className="home-hero__eyebrow">
              {eyebrow}
            </Eyebrow>
          )}
          <DisplayTitle as="h1" size="hero" align="center" className="home-hero__title">
            <span id="home-hero-title">{title}</span>
          </DisplayTitle>
          {lead && <p className="home-hero__lead">{lead}</p>}
          {(primaryCta || secondaryCta) && (
            <div className="home-hero__actions">
              {primaryCta && (
                <Button href={primaryCta.href} variant="primary" icon={<ArrowRightIcon />}>
                  {primaryCta.label}
                </Button>
              )}
              {secondaryCta && (
                <Button href={secondaryCta.href} variant="outline">
                  {secondaryCta.label}
                </Button>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
