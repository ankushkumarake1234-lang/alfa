import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface PanelProps {
  children: ReactNode;
  className?: string;
  tone?: "light" | "dark";
  accent?: boolean;
}

export function Panel({
  children,
  className,
  tone = "light",
  accent = false,
}: PanelProps) {
  return (
    <div
      className={cn(
        "relative rounded-[16px] border p-6 sm:p-7",
        tone === "light"
          ? "border-border-neutral bg-pure-white text-secondary-text shadow-[0_6px_20px_rgba(21,23,25,0.04)]"
          : "border-border-dark bg-carbon-black/70 text-light-text",
        accent && "border-t-4 border-t-industrial-yellow",
        className,
      )}
    >
      {children}
    </div>
  );
}
