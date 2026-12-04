"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Logo } from "@/components/brand/Logo/Logo";
import { Button } from "@/components/ui/Button/Button";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher/LanguageSwitcher";
import { NavLink } from "@/components/layout/NavLink/NavLink";
import type { LanguageOption, NavItem } from "@/content/site";
import "./header.css";

export interface HeaderProps {
  navItems?: NavItem[];
  languages?: LanguageOption[];
  defaultLanguage?: string;
  cta?: { label: string; href: string };
  className?: string;
}

/**
 * Site header: logo, centred navigation, language switcher and a violet CTA.
 * Only the logo is required; each other part renders when its prop is passed.
 * The active nav item is derived from the current route.
 */
export function Header({ navItems = [], languages = [], defaultLanguage = "en", cta, className = "" }: HeaderProps) {
  const pathname = usePathname();
  const [language, setLanguage] = useState(defaultLanguage);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className={`header ${className}`.trim()}>
      <Link href="/" className="header__logo" aria-label="Solidarity Café, home">
        <Logo />
      </Link>

      {navItems.length > 0 && (
        <nav className="header__nav" aria-label="Main">
          <ul className="header__nav-list">
            {navItems.map((item) => (
              <li key={item.href} className="header__nav-item">
                <NavLink label={item.label} href={item.href} active={isActive(item.href)} />
              </li>
            ))}
          </ul>
        </nav>
      )}

      {(languages.length > 0 || cta) && (
        <div className="header__actions">
          {languages.length > 0 && <LanguageSwitcher languages={languages} current={language} onChange={setLanguage} />}
          {cta && (
            <Button href={cta.href} variant="violet" size="sm" className="header__cta">
              {cta.label}
            </Button>
          )}
        </div>
      )}
    </header>
  );
}
