import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface PanelProps {
  children: ReactNode;
  className?: string;
  tone?: "light" | "dark";
  accent?: boolean;
  corners?: boolean;
}

export function Panel({
  children,
  className,
  tone = "light",
  accent = false,
  corners = false,
}: PanelProps) {
  return (
    <div
      className={cn(
        "relative rounded-[4px] border p-6 sm:p-7",
        tone === "light"
          ? "border-border-light bg-pure-white text-dark-body shadow-[0_8px_24px_rgba(16,38,61,0.06)]"
          : "border-border-dark bg-midnight-black/60 text-light-body",
        accent && "border-t-2 border-t-engineering-red",
        className,
      )}
    >
      {corners ? (
        <>
          <span
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute -top-px -left-px h-2.5 w-2.5 border-t border-l",
              tone === "light" ? "border-industrial-navy/40" : "border-light-body/60",
            )}
          />
          <span
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute -top-px -right-px h-2.5 w-2.5 border-t border-r",
              tone === "light" ? "border-industrial-navy/40" : "border-light-body/60",
            )}
          />
          <span
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute -bottom-px -left-px h-2.5 w-2.5 border-b border-l",
              tone === "light" ? "border-industrial-navy/40" : "border-light-body/60",
            )}
          />
          <span
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute -bottom-px -right-px h-2.5 w-2.5 border-b border-r",
              tone === "light" ? "border-industrial-navy/40" : "border-light-body/60",
            )}
          />
        </>
      ) : null}
      {children}
    </div>
  );
}
