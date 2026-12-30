import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "outline-dark"
  | "outline-black"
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
    "bg-industrial-yellow text-carbon-black border border-industrial-yellow hover:bg-industrial-yellow-hover hover:border-industrial-yellow-hover shadow-sm",
  secondary:
    "bg-carbon-black text-pure-white border border-carbon-black hover:bg-deep-charcoal hover:border-deep-charcoal shadow-sm",
  outline:
    "bg-transparent text-pure-white border border-pure-white/40 hover:border-industrial-yellow hover:text-industrial-yellow",
  "outline-dark":
    "bg-transparent text-carbon-black border border-carbon-black/25 hover:border-carbon-black hover:bg-carbon-black hover:text-pure-white",
  "outline-black":
    "bg-transparent text-carbon-black border border-carbon-black/45 hover:bg-carbon-black hover:text-industrial-yellow",
  ghost:
    "bg-transparent text-secondary-text border border-transparent hover:text-carbon-black hover:bg-carbon-black/5",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "min-h-10 px-5 text-[13px]",
  md: "min-h-11.5 px-6 text-sm",
  lg: "min-h-13 px-7 text-[15px]",
};

export function Button(props: ButtonProps) {
  const { variant = "primary", size = "md", className, children } = props;

  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-[-0.005em] transition-all duration-150 cursor-pointer disabled:cursor-not-allowed disabled:opacity-55 whitespace-nowrap active:scale-[0.98]",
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
