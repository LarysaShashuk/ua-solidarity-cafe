import Link from "next/link";
import { FooterOrnament } from "@/components/brand/FooterOrnament/FooterOrnament";
import { SocialIcon } from "@/components/brand/SocialIcon/SocialIcon";
import { ArrowRightIcon } from "@/components/ui/ArrowRightIcon/ArrowRightIcon";
import { Button } from "@/components/ui/Button/Button";
import type { FooterColumnContent, SocialLink } from "@/content/site";
import "./footer.css";

export interface FooterProps {
  brand?: string;
  statement: string;
  cta?: { label: string; href: string };
  columns?: FooterColumnContent[];
  legal?: { label: string; href: string }[];
  copyright?: string;
  social?: SocialLink[];
  className?: string;
}

/**
 * Deep-red site footer with brand statement, info columns, legal links and social icons.
 * Only the statement is required; each other part renders when its prop is passed.
 */
export function Footer({ brand, statement, cta, columns = [], legal = [], copyright, social = [], className = "" }: FooterProps) {
  return (
    <footer className={`footer ${className}`.trim()}>
      <FooterOrnament className="footer__ornament" />

      <div className="footer__top">
        <div className="footer__brand">
          {brand && <p className="footer__brand-name">{brand}</p>}
          <p className="footer__statement">{statement}</p>
          {cta && (
            <Button href={cta.href} variant="primary" className="button--on-invert" icon={<ArrowRightIcon />}>
              {cta.label}
            </Button>
          )}
        </div>

        {columns.map((column) => (
          <div key={column.heading} className="footer__column">
            <h2 className="footer__heading">{column.heading}</h2>
            <ul className="footer__lines">
              {column.lines.map((line) => (
                <li key={line} className="footer__line">
                  {line}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {(legal.length > 0 || copyright || social.length > 0) && (
        <div className="footer__bottom">
          <ul className="footer__legal">
            {legal.map((item) => (
              <li key={item.href} className="footer__legal-item">
                <Link href={item.href} className="footer__legal-link">
                  {item.label}
                </Link>
              </li>
            ))}
            {copyright && <li className="footer__legal-item footer__copyright">{copyright}</li>}
          </ul>

          <ul className="footer__social">
            {social.map((item) => (
              <li key={item.name} className="footer__social-item">
                <a className="footer__social-link" href={item.href} aria-label={item.label} target="_blank" rel="noreferrer">
                  <SocialIcon name={item.name} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </footer>
  );
}
