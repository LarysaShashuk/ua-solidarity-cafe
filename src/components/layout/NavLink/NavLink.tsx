import Link from "next/link";
import "./nav-link.css";

export interface NavLinkProps {
  label: string;
  href: string;
  active?: boolean;
  className?: string;
}

/** Header navigation item: label plus the short red bar shown under the active page. */
export function NavLink({ label, href, active = false, className = "" }: NavLinkProps) {
  return (
    <Link
      href={href}
      className={`nav-link ${active ? "nav-link--active" : ""} ${className}`.trim()}
      aria-current={active ? "page" : undefined}
    >
      <span className="nav-link__label">{label}</span>
      <span className="nav-link__indicator" aria-hidden="true" />
    </Link>
  );
}
