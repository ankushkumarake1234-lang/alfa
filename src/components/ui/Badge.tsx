import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface BadgeProps {
  children: ReactNode;
  variant?: "default" | "accent" | "placeholder" | "metallic";
  className?: string;
}

const VARIANT_CLASSES: Record<NonNullable<BadgeProps["variant"]>, string> = {
  default:
    "border-metallic-silver/25 bg-navy-elevated text-metallic-silver",
  accent:
    "border-industrial-red/60 bg-industrial-red/15 text-white",
  placeholder:
    "border-metallic-silver/40 bg-deep-blue/60 text-white",
  metallic:
    "border-metallic-silver/35 bg-metallic-surface text-white",
};

export function Badge({
  children,
  variant = "default",
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-[2px] border px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em]",
        VARIANT_CLASSES[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
