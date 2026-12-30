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
      ? "text-4xl sm:text-5xl lg:text-[3.4rem]"
      : as === "h2"
        ? "text-3xl sm:text-4xl lg:text-[2.75rem]"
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
              "mb-3 flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em]",
              isDark ? "text-light-body" : "text-dark-body",
              align === "center" && "justify-center",
            )}
          >
            <span
              className="inline-block h-[2px] w-7 bg-engineering-red"
              aria-hidden="true"
            />
            <span>{eyebrow}</span>
          </p>
        ) : null}

        <HeadingTag
          className={cn(
            "font-display font-bold uppercase leading-[1.02] tracking-[0.015em]",
            isDark ? "text-pure-white" : "text-dark-heading",
            sizeClass,
          )}
        >
          {title}
        </HeadingTag>

        {description ? (
          <p
            className={cn(
              "mt-4 max-w-xl text-base leading-relaxed",
              isDark ? "text-light-body" : "text-dark-body",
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
