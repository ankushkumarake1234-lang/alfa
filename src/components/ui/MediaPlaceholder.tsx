import { Box, Film, Image as ImageIcon } from "lucide-react";
import { Badge } from "./Badge";
import { cn } from "@/lib/cn";

export type MediaPlaceholderKind = "photo" | "video" | "model";

export interface MediaPlaceholderProps {
  kind: MediaPlaceholderKind;
  label: string;
  expectedPath: string;
  aspect?: "16/9" | "4/3" | "3/2" | "square" | "tall";
  description?: string;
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
  photo: { tag: "Placeholder Visual", Icon: ImageIcon },
  video: { tag: "Video Placeholder", Icon: Film },
  model: { tag: "3D Model Slot (.glb)", Icon: Box },
};

export function MediaPlaceholder({
  kind,
  label,
  expectedPath,
  aspect = "16/9",
  description,
  className,
}: MediaPlaceholderProps) {
  const { tag, Icon } = KIND_META[kind];

  return (
    <figure
      className={cn(
        "group relative flex w-full flex-col justify-between overflow-hidden border border-dashed border-metallic-silver/35 bg-navy-elevated bg-machined-grid-dense p-5 sm:p-6",
        ASPECT_CLASSES[aspect],
        className,
      )}
    >
      {/* Decorative machined crosshairs */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 h-3 w-3 border-t-2 border-l-2 border-industrial-red"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-3 w-3 border-r-2 border-b-2 border-metallic-silver/50"
      />

      <div className="relative z-10 flex items-center justify-between gap-2">
        <Badge variant="placeholder">
          <Icon className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{tag}</span>
        </Badge>
      </div>

      <figcaption className="relative z-10 mt-auto space-y-1.5 pt-6">
        <p className="font-display text-lg font-bold uppercase tracking-[0.04em] text-white sm:text-xl">
          {label}
        </p>
        {description ? (
          <p className="max-w-md text-xs leading-relaxed text-metallic-silver sm:text-sm">
            {description}
          </p>
        ) : null}
        <p className="font-mono text-[11px] text-metallic-silver/80 break-all">
          Asset path: {expectedPath}
        </p>
      </figcaption>
    </figure>
  );
}
