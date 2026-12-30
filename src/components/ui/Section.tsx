import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export type SectionSurface =
  | "white"
  | "off-white"
  | "grey"
  | "charcoal"
  | "black"
  | "yellow";

export interface SectionProps {
  id?: string;
  children: ReactNode;
  className?: string;
  surface?: SectionSurface;
  spacing?: "default" | "compact" | "spacious";
  bordered?: boolean;
}

const SURFACE_CLASSES: Record<SectionSurface, string> = {
  white: "bg-pure-white text-secondary-text",
  "off-white": "bg-off-white text-secondary-text",
  grey: "bg-steel-grey text-secondary-text",
  charcoal: "bg-deep-charcoal text-light-text",
  black: "bg-carbon-black text-light-text",
  yellow: "bg-industrial-yellow text-carbon-black",
};

const BORDER_CLASSES: Record<SectionSurface, string> = {
  white: "border-b border-border-neutral",
  "off-white": "border-b border-border-neutral",
  grey: "border-b border-border-neutral",
  charcoal: "border-b border-border-dark",
  black: "border-b border-border-dark",
  yellow: "border-b border-carbon-black/10",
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
  surface = "off-white",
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
