import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface BadgeProps {
  children: ReactNode;
  variant?: "default" | "accent" | "placeholder" | "dark";
  className?: string;
}

const VARIANT_CLASSES: Record<NonNullable<BadgeProps["variant"]>, string> = {
  default: "border-border-neutral bg-steel-grey text-carbon-black",
  accent: "border-industrial-yellow bg-industrial-yellow text-carbon-black",
  placeholder: "border-border-neutral bg-off-white text-secondary-text",
  dark: "border-pure-white/20 bg-pure-white/10 text-pure-white",
};

export function Badge({
  children,
  variant = "default",
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium",
        VARIANT_CLASSES[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
