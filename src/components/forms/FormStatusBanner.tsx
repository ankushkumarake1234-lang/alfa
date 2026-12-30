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
    container: "border-blue-border bg-deep-blue/40 text-white",
    Icon: Info,
  },
  success: {
    container: "border-metallic-silver/45 bg-deep-blue/55 text-white",
    Icon: CheckCircle2,
  },
  error: {
    container: "border-industrial-red bg-industrial-red/15 text-white",
    Icon: AlertCircle,
  },
} as const;

export function FormStatusBanner({
  tone,
  title,
  description,
  className,
}: FormStatusBannerProps) {
  const { container, Icon } = TONE_STYLES[tone];

  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      aria-live={tone === "error" ? "assertive" : "polite"}
      className={cn(
        "flex items-start gap-3 rounded-[2px] border px-4 py-3.5 text-sm",
        container,
        className,
      )}
    >
      <Icon className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
      <div className="space-y-1">
        <p className="font-semibold">{title}</p>
        {description ? (
          <p className="leading-relaxed text-metallic-silver">{description}</p>
        ) : null}
      </div>
    </div>
  );
}
