import { AlertCircle, CheckCircle2, Info } from "lucide-react";
import { cn } from "@/lib/cn";

export interface FormStatusBannerProps {
  tone: "info" | "success" | "error";
  title: string;
  description?: string;
  className?: string;
}

const TONE_STYLES = {
  info: {
    container: "border-industrial-navy/25 bg-metallic-grey text-dark-heading",
    iconColor: "text-industrial-navy",
    descColor: "text-dark-body",
    Icon: Info,
  },
  success: {
    container: "border-[#1f6f52]/35 bg-[#eef7f3] text-[#114231]",
    iconColor: "text-[#1f6f52]",
    descColor: "text-[#285b47]",
    Icon: CheckCircle2,
  },
  error: {
    container: "border-engineering-red/40 bg-[#fff5f5] text-[#8c131c]",
    iconColor: "text-engineering-red",
    descColor: "text-[#6d1f26]",
    Icon: AlertCircle,
  },
} as const;

export function FormStatusBanner({
  tone,
  title,
  description,
  className,
}: FormStatusBannerProps) {
  const { container, iconColor, descColor, Icon } = TONE_STYLES[tone];

  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      aria-live={tone === "error" ? "assertive" : "polite"}
      className={cn(
        "flex items-start gap-3 rounded-[4px] border px-4 py-3.5 text-sm",
        container,
        className,
      )}
    >
      <Icon className={cn("mt-0.5 h-5 w-5 shrink-0", iconColor)} aria-hidden="true" />
      <div className="space-y-0.5">
        <p className="font-semibold">{title}</p>
        {description ? (
          <p className={cn("leading-relaxed", descColor)}>{description}</p>
        ) : null}
      </div>
    </div>
  );
}
