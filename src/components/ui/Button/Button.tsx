import type { ComponentPropsWithoutRef, ReactNode } from "react";
import Link from "next/link";
import "./button.css";

export type ButtonVariant = "primary" | "outline" | "violet";
export type ButtonSize = "md" | "sm";

interface ButtonBaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Optional trailing icon, e.g. `<ArrowRightIcon />`. */
  icon?: ReactNode;
  className?: string;
  children: ReactNode;
}

type ButtonAsLink = ButtonBaseProps & { href: string } & Omit<ComponentPropsWithoutRef<typeof Link>, "href" | "className" | "children">;
type ButtonAsButton = ButtonBaseProps & { href?: undefined } & Omit<ComponentPropsWithoutRef<"button">, "className" | "children">;

export type ButtonProps = ButtonAsLink | ButtonAsButton;

function classes({ variant = "primary", size = "md", className = "" }: ButtonBaseProps) {
  return `button button--${variant} button--${size} ${className}`.trim();
}

/**
 * Pill button. Renders a Next `Link` when `href` is given, otherwise a `<button>`.
 * BEM: `.button`, `.button--primary|outline|violet`, `.button--md|sm`, `.button__label`, `.button__icon`.
 */
export function Button(props: ButtonProps) {
  const { variant, size, icon, className, children } = props;
  const content = (
    <>
      <span className="button__label">{children}</span>
      {icon ? <span className="button__icon">{icon}</span> : null}
    </>
  );

  if (props.href !== undefined) {
    const { href, variant: _v, size: _s, icon: _i, className: _c, children: _ch, ...rest } = props;
    return (
      <Link href={href} className={classes({ variant, size, className, children })} {...rest}>
        {content}
      </Link>
    );
  }

  const { variant: _v, size: _s, icon: _i, className: _c, children: _ch, type = "button", ...rest } = props;
  return (
    <button type={type} className={classes({ variant, size, className, children })} {...rest}>
      {content}
    </button>
  );
}
