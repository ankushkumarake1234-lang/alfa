import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface PanelProps {
  children: ReactNode;
  className?: string;
  accent?: boolean;
  corners?: boolean;
}

export function Panel({
  children,
  className,
  accent = false,
  corners = false,
}: PanelProps) {
  return (
    <div
      className={cn(
        "relative border border-metallic-silver/18 bg-metallic-surface p-6 sm:p-7",
        accent && "border-t-2 border-t-industrial-red",
        className,
      )}
    >
      {corners ? (
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-px -left-px h-2.5 w-2.5 border-t border-l border-metallic-silver/70"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-px -right-px h-2.5 w-2.5 border-t border-r border-metallic-silver/70"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-px -left-px h-2.5 w-2.5 border-b border-l border-metallic-silver/70"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-px -right-px h-2.5 w-2.5 border-b border-r border-metallic-silver/70"
          />
        </>
      ) : null}
      {children}
    </div>
  );
}
