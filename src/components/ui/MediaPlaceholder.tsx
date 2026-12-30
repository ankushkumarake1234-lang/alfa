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
  photo: { tag: "Photo placeholder", Icon: ImageIcon },
  video: { tag: "Video placeholder", Icon: Film },
  model: { tag: "3D model slot (.glb)", Icon: Box },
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
        "relative flex w-full flex-col justify-between overflow-hidden rounded-[24px] border border-dashed p-6",
        isDark
          ? "border-pure-white/25 bg-deep-charcoal bg-machined-grid"
          : "border-border-neutral bg-steel-grey/60 bg-blueprint-light",
        ASPECT_CLASSES[aspect],
        className,
      )}
    >
      <div className="relative z-10">
        <span
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium",
            isDark
              ? "border-pure-white/20 bg-carbon-black text-pure-white"
              : "border-border-neutral bg-pure-white text-primary-text",
          )}
        >
          <Icon className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{tag}</span>
        </span>
      </div>

      <figcaption className="relative z-10 mt-auto space-y-1.5 pt-6">
        <p
          className={cn(
            "font-display text-xl font-semibold tracking-[-0.01em]",
            isDark ? "text-pure-white" : "text-primary-text",
          )}
        >
          {label}
        </p>
        {description ? (
          <p
            className={cn(
              "max-w-md text-sm leading-relaxed",
              isDark ? "text-light-text" : "text-secondary-text",
            )}
          >
            {description}
          </p>
        ) : null}
        <p
          className={cn(
            "font-mono text-xs break-all",
            isDark ? "text-light-text/80" : "text-secondary-text",
          )}
        >
          {expectedPath}
        </p>
      </figcaption>
    </figure>
  );
}
