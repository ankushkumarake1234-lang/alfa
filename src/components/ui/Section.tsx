import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export type SectionSurface =
  | "white"
  | "grey"
  | "navy"
  | "midnight"
  | "steel"
  | "red";

export interface SectionProps {
  id?: string;
  children: ReactNode;
  className?: string;
  surface?: SectionSurface;
  spacing?: "default" | "compact" | "spacious";
  bordered?: boolean;
}

const SURFACE_CLASSES: Record<SectionSurface, string> = {
  white: "bg-pure-white text-dark-body",
  grey: "bg-metallic-grey text-dark-body",
  navy: "bg-industrial-navy text-light-body",
  midnight: "bg-midnight-black text-light-body",
  steel: "bg-deep-steel text-light-body",
  red: "bg-engineering-red text-pure-white",
};

const BORDER_CLASSES: Record<SectionSurface, string> = {
  white: "border-b border-border-light",
  grey: "border-b border-border-light",
  navy: "border-b border-border-dark",
  midnight: "border-b border-border-dark",
  steel: "border-b border-border-dark",
  red: "border-b border-pure-white/15",
};

const SPACING_CLASSES: Record<NonNullable<SectionProps["spacing"]>, string> = {
  compact: "py-12 sm:py-16",
  default: "py-16 sm:py-22 lg:py-26",
  spacious: "py-20 sm:py-28 lg:py-32",
};

export function Section({
  id,
  children,
  className,
  surface = "white",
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
        bordered && BORDER_CLASSES[surface],
        className,
      )}
    >
      {children}
    </section>
  );
}
