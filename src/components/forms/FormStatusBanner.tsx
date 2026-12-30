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
    container: "border-border-neutral bg-pure-white text-primary-text",
    iconColor: "text-carbon-black",
    descColor: "text-secondary-text",
    Icon: Info,
  },
  success: {
    container: "border-[#216e4e]/35 bg-[#eef7f3] text-[#114231]",
    iconColor: "text-[#216e4e]",
    descColor: "text-[#285b47]",
    Icon: CheckCircle2,
  },
  error: {
    container: "border-error/40 bg-[#fff5f5] text-[#8c131c]",
    iconColor: "text-error",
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
        "flex items-start gap-3 rounded-[12px] border px-4 py-3.5 text-sm",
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
