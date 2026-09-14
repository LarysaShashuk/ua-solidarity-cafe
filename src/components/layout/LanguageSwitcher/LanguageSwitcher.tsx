import type { LanguageOption } from "@/content/site";
import "./language-switcher.css";

export interface LanguageSwitcherProps {
  languages: LanguageOption[];
  current: string;
  /** Called with the language code. Optional: without it the items are static labels. */
  onChange?: (code: string) => void;
  className?: string;
}

/** Row of two-letter language codes; the active one is fully opaque. */
export function LanguageSwitcher({ languages, current, onChange, className = "" }: LanguageSwitcherProps) {
  return (
    <ul className={`lang-switcher ${className}`.trim()} aria-label="Language">
      {languages.map((lang) => {
        const active = lang.code === current;
        return (
          <li key={lang.code} className="lang-switcher__item">
            <button
              type="button"
              className={`lang-switcher__button ${active ? "lang-switcher__button--active" : ""}`.trim()}
              aria-pressed={active}
              lang={lang.code === "ua" ? "uk" : lang.code}
              onClick={onChange ? () => onChange(lang.code) : undefined}
            >
              {lang.label}
            </button>
          </li>
        );
      })}
    </ul>
  );
}
