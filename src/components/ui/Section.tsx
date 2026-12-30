import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface SectionProps {
  id?: string;
  children: ReactNode;
  className?: string;
  surface?: "navy" | "elevated" | "deep-blue" | "grid";
  spacing?: "default" | "compact" | "spacious";
  bordered?: boolean;
}

const SURFACE_CLASSES: Record<NonNullable<SectionProps["surface"]>, string> = {
  navy: "bg-midnight-navy",
  elevated: "bg-navy-elevated",
  "deep-blue": "bg-deep-blue/40",
  grid: "bg-midnight-navy bg-machined-grid",
};

const SPACING_CLASSES: Record<NonNullable<SectionProps["spacing"]>, string> = {
  compact: "py-12 sm:py-16",
  default: "py-16 sm:py-20 lg:py-24",
  spacious: "py-20 sm:py-28 lg:py-32",
};

export function Section({
  id,
  children,
  className,
  surface = "navy",
  spacing = "default",
  bordered = false,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "relative",
        SURFACE_CLASSES[surface],
        SPACING_CLASSES[spacing],
        bordered && "border-b border-metallic-silver/15",
        className,
      )}
    >
      {children}
    </section>
  );
}
