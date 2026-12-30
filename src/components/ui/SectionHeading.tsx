import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  as?: "h1" | "h2" | "h3";
  align?: "left" | "center";
  action?: ReactNode;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  as = "h2",
  align = "left",
  action,
  className,
}: SectionHeadingProps) {
  const HeadingTag = as;

  const sizeClass =
    as === "h1"
      ? "text-4xl sm:text-5xl lg:text-6xl"
      : as === "h2"
        ? "text-3xl sm:text-4xl lg:text-5xl"
        : "text-2xl sm:text-3xl";

  return (
    <div
      className={cn(
        "flex flex-col gap-5",
        action ? "md:flex-row md:items-end md:justify-between" : "",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className,
      )}
    >
      <div className={cn("max-w-3xl", align === "center" && "mx-auto")}>
        {eyebrow ? (
          <p
            className={cn(
              "mb-3 flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-metallic-silver",
              align === "center" && "justify-center",
            )}
          >
            <span
              className="inline-block h-[2px] w-7 bg-industrial-red"
              aria-hidden="true"
            />
            <span>{eyebrow}</span>
          </p>
        ) : null}

        <HeadingTag
          className={cn(
            "font-display font-bold uppercase leading-[0.98] tracking-[0.02em] text-white",
            sizeClass,
          )}
        >
          {title}
        </HeadingTag>

        {description ? (
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-metallic-silver sm:text-lg">
            {description}
          </p>
        ) : null}
      </div>

      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
