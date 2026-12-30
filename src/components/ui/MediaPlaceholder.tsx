import { Box, Film, Image as ImageIcon } from "lucide-react";
import { cn } from "@/lib/cn";

export type MediaPlaceholderKind = "photo" | "video" | "model";

export interface MediaPlaceholderProps {
  kind: MediaPlaceholderKind;
  label: string;
  expectedPath: string;
  aspect?: "16/9" | "4/3" | "3/2" | "square" | "tall";
  description?: string;
  tone?: "light" | "dark";
  className?: string;
}

const ASPECT_CLASSES: Record<NonNullable<MediaPlaceholderProps["aspect"]>, string> = {
  "16/9": "aspect-video",
  "4/3": "aspect-[4/3]",
  "3/2": "aspect-[3/2]",
  square: "aspect-square",
  tall: "aspect-[4/5]",
};

const KIND_META: Record<
  MediaPlaceholderKind,
  { tag: string; Icon: typeof ImageIcon }
> = {
  photo: { tag: "Photo Placeholder", Icon: ImageIcon },
  video: { tag: "Video Placeholder", Icon: Film },
  model: { tag: "3D Model Slot (.glb)", Icon: Box },
};

export function MediaPlaceholder({
  kind,
  label,
  expectedPath,
  aspect = "16/9",
  description,
  tone = "light",
  className,
}: MediaPlaceholderProps) {
  const { tag, Icon } = KIND_META[kind];
  const isDark = tone === "dark";

  return (
    <figure
      className={cn(
        "relative flex w-full flex-col justify-between overflow-hidden rounded-[4px] border border-dashed p-5 sm:p-6",
        isDark
          ? "border-light-body/35 bg-midnight-black/60 bg-machined-grid-dense"
          : "border-industrial-navy/25 bg-metallic-grey bg-blueprint-light",
        ASPECT_CLASSES[aspect],
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 h-3.5 w-3.5 border-t-2 border-l-2 border-engineering-red"
      />

      <div className="relative z-10">
        <span
          className={cn(
            "inline-flex items-center gap-1.5 rounded-[2px] border px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.12em]",
            isDark
              ? "border-light-body/30 bg-deep-steel text-pure-white"
              : "border-industrial-navy/20 bg-pure-white text-dark-heading",
          )}
        >
          <Icon className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{tag}</span>
        </span>
      </div>

      <figcaption className="relative z-10 mt-auto space-y-1.5 pt-6">
        <p
          className={cn(
            "font-display text-lg font-bold uppercase tracking-[0.03em] sm:text-xl",
            isDark ? "text-pure-white" : "text-dark-heading",
          )}
        >
          {label}
        </p>
        {description ? (
          <p
            className={cn(
              "max-w-md text-xs leading-relaxed sm:text-sm",
              isDark ? "text-light-body" : "text-dark-body",
            )}
          >
            {description}
          </p>
        ) : null}
        <p
          className={cn(
            "font-mono text-[11px] break-all",
            isDark ? "text-light-body/85" : "text-dark-body",
          )}
        >
          Asset slot: {expectedPath}
        </p>
      </figcaption>
    </figure>
  );
}
