import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  as?: "h1" | "h2" | "h3";
  align?: "left" | "center";
  tone?: "light" | "dark";
  action?: ReactNode;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  as = "h2",
  align = "left",
  tone = "light",
  action,
  className,
}: SectionHeadingProps) {
  const HeadingTag = as;
  const isDark = tone === "dark";

  const sizeClass =
    as === "h1"
      ? "text-[clamp(2.25rem,4.5vw,3.5rem)]"
      : as === "h2"
        ? "text-[clamp(2rem,3.6vw,3.1rem)]"
        : "text-2xl sm:text-3xl";

  return (
    <div
      className={cn(
        "flex flex-col gap-5",
        action ? "lg:flex-row lg:items-end lg:justify-between" : "",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className,
      )}
    >
      <div className={cn("max-w-2xl", align === "center" && "mx-auto")}>
        {eyebrow ? (
          <p
            className={cn(
              "mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em]",
              isDark ? "text-industrial-yellow" : "text-carbon-black",
              align === "center" && "justify-center",
            )}
          >
            <span
              className="inline-block h-2 w-2 rounded-full bg-industrial-yellow"
              aria-hidden="true"
            />
            <span>{eyebrow}</span>
          </p>
        ) : null}

        <HeadingTag
          className={cn(
            "font-display font-bold leading-[1.08] tracking-[-0.02em]",
            isDark ? "text-pure-white" : "text-primary-text",
            sizeClass,
          )}
        >
          {title}
        </HeadingTag>

        {description ? (
          <p
            className={cn(
              "mt-4 max-w-xl text-base leading-relaxed sm:text-[1.0625rem]",
              isDark ? "text-light-text" : "text-secondary-text",
            )}
          >
            {description}
          </p>
        ) : null}
      </div>

      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
