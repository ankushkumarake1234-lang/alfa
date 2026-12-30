import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface BadgeProps {
  children: ReactNode;
  variant?: "default" | "accent" | "placeholder" | "metallic" | "dark";
  className?: string;
}

const VARIANT_CLASSES: Record<NonNullable<BadgeProps["variant"]>, string> = {
  default: "border-border-light bg-metallic-grey text-dark-heading",
  accent: "border-engineering-red/30 bg-engineering-red/10 text-engineering-red",
  placeholder: "border-industrial-navy/20 bg-metallic-grey text-dark-body",
  metallic: "border-pure-white/25 bg-pure-white/10 text-pure-white",
  dark: "border-border-dark bg-midnight-black text-light-body",
};

export function Badge({
  children,
  variant = "default",
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-[2px] border px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.13em]",
        VARIANT_CLASSES[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
