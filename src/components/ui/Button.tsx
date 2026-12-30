import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "outline-dark"
  | "white"
  | "outline-white"
  | "ghost";

export type ButtonSize = "sm" | "md" | "lg";

interface BaseButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

type ButtonAsButton = BaseButtonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseButtonProps> & {
    href?: undefined;
  };

type ButtonAsLink = BaseButtonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseButtonProps> & {
    href: string;
    external?: boolean;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-engineering-red text-pure-white border border-engineering-red hover:bg-engineering-red-hover hover:border-engineering-red-hover shadow-sm",
  secondary:
    "bg-industrial-navy text-pure-white border border-industrial-navy hover:bg-deep-steel hover:border-deep-steel shadow-sm",
  outline:
    "bg-transparent text-pure-white border border-pure-white/45 hover:border-pure-white hover:bg-pure-white/10",
  "outline-dark":
    "bg-transparent text-dark-heading border border-industrial-navy/30 hover:border-industrial-navy hover:bg-industrial-navy hover:text-pure-white",
  white:
    "bg-pure-white text-dark-heading border border-pure-white hover:bg-metallic-grey shadow-sm",
  "outline-white":
    "bg-transparent text-pure-white border border-pure-white/75 hover:bg-pure-white hover:text-engineering-red",
  ghost:
    "bg-transparent text-dark-body border border-transparent hover:text-dark-heading hover:bg-industrial-navy/5",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "min-h-10 px-4 text-xs",
  md: "min-h-11 px-5.5 text-xs sm:text-sm",
  lg: "min-h-12.5 px-7 text-sm",
};

export function Button(props: ButtonProps) {
  const { variant = "primary", size = "md", className, children } = props;

  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-[4px] font-semibold uppercase tracking-[0.09em] transition-all duration-150 cursor-pointer disabled:cursor-not-allowed disabled:opacity-55 whitespace-nowrap",
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className,
  );

  if (typeof props.href === "string") {
    const {
      href,
      external,
      variant: _v,
      size: _s,
      className: _c,
      children: _ch,
      ...anchorProps
    } = props;
    void _v;
    void _s;
    void _c;
    void _ch;

    const isExternal = external ?? /^https?:\/\//.test(href);

    if (isExternal) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
          {...anchorProps}
        >
          {children}
        </a>
      );
    }

    return (
      <Link href={href} className={classes} {...anchorProps}>
        {children}
      </Link>
    );
  }

  const {
    variant: _v,
    size: _s,
    className: _c,
    children: _ch,
    type = "button",
    ...buttonProps
  } = props;
  void _v;
  void _s;
  void _c;
  void _ch;

  return (
    <button type={type} className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
