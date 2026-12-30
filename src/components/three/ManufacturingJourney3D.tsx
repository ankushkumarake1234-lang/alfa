"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import {
  useEffect,
  useRef,
  useState,
  type MutableRefObject,
} from "react";
import {
  Info,
  Layers,
  Minus,
  Plus,
  RotateCcw,
  X,
} from "lucide-react";
import type { ModelHotspot } from "@/config/homepage";
import { cn } from "@/lib/cn";

const ManufacturingCanvas = dynamic(() => import("./ManufacturingCanvas"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-midnight-navy bg-machined-grid-dense">
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-metallic-silver">
        Initializing 3D Scene…
      </p>
    </div>
  ),
});

function detectWebGL(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl")),
    );
  } catch {
    return false;
  }
}

function detectLowPower(): boolean {
  if (typeof navigator === "undefined") return false;
  const cores = navigator.hardwareConcurrency ?? 8;
  const memory = (navigator as Navigator & { deviceMemory?: number })
    .deviceMemory;
  return cores <= 4 || (typeof memory === "number" && memory <= 4);
}

interface StaticFallbackProps {
  stageNumber: string;
  stageTitle: string;
  reason?: string;
}

function StaticFallback({ stageNumber, stageTitle, reason }: StaticFallbackProps) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-midnight-navy">
      <Image
        src="/images/services/press-tools.jpg"
        alt="Static fallback visual of an illustrative press tool assembly"
        fill
        sizes="(min-width: 1024px) 46vw, 100vw"
        className="object-cover opacity-80"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-midnight-navy via-midnight-navy/35 to-transparent"
      />
      <div className="absolute right-4 bottom-4 left-4 space-y-1">
        <p className="font-display text-2xl font-bold uppercase tracking-[0.04em] text-white">
          {stageNumber} · {stageTitle}
        </p>
        <p className="text-xs text-metallic-silver">
          {reason ?? "Static illustrative press tool preview"}
        </p>
      </div>
    </div>
  );
}

export interface ManufacturingJourney3DProps {
  scrollProgressRef: MutableRefObject<number>;
  activeStageIndex: number;
  stageNumber: string;
  stageTitle: string;
  reducedMotion: boolean;
}

export function ManufacturingJourney3D({
  scrollProgressRef,
  activeStageIndex,
  stageNumber,
  stageTitle,
  reducedMotion,
}: ManufacturingJourney3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [shouldMountCanvas, setShouldMountCanvas] = useState(false);
  const [webglAvailable, setWebglAvailable] = useState<boolean | null>(null);
  const [lowPower, setLowPower] = useState(false);
  const [overrideState, setOverrideState] = useState<{
    stage: number;
    value: boolean;
  } | null>(null);
  const [hotspotsState, setHotspotsState] = useState<{
    stage: number;
    show: boolean;
  } | null>(null);
  const [hotspotSelection, setHotspotSelection] = useState<{
    stage: number;
    spot: ModelHotspot | null;
  } | null>(null);
  const [resetSignal, setResetSignal] = useState(0);
  const [zoomSignal, setZoomSignal] = useState({ id: 0, delta: 0 });

  // Derive stage-scoped overrides so switching stages resets cleanly without effects
  const explodedOverride =
    overrideState?.stage === activeStageIndex ? overrideState.value : null;
  const showHotspots =
    hotspotsState?.stage === activeStageIndex
      ? hotspotsState.show
      : activeStageIndex >= 3;
  const activeHotspot =
    hotspotSelection?.stage === activeStageIndex ? hotspotSelection.spot : null;

  const setActiveHotspot = (spot: ModelHotspot | null) => {
    setHotspotSelection({ stage: activeStageIndex, spot });
  };

  // Lazy-mount Three.js only when user scrolls near this section
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const webglOk = detectWebGL();
    setWebglAvailable(webglOk);
    setLowPower(detectLowPower());

    if (!webglOk) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldMountCanvas(true);
          observer.disconnect();
        }
      },
      { rootMargin: "320px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const isExploded =
    explodedOverride !== null ? explodedOverride : activeStageIndex === 3;

  const toggleExplode = () => {
    setOverrideState((prev) => {
      const current =
        prev?.stage === activeStageIndex ? prev.value : activeStageIndex === 3;
      return { stage: activeStageIndex, value: !current };
    });
  };

  const handleZoom = (delta: number) => {
    setZoomSignal((prev) => ({ id: prev.id + 1, delta }));
  };

  const handleReset = () => {
    setOverrideState(null);
    setHotspotSelection(null);
    setResetSignal((prev) => prev + 1);
  };

  const fallback = (
    <StaticFallback
      stageNumber={stageNumber}
      stageTitle={stageTitle}
      reason={
        webglAvailable === false
          ? "WebGL unavailable — showing static representative image"
          : "Illustrative press tool visual"
      }
    />
  );

  return (
    <div ref={containerRef} className="w-full space-y-3">
      {/* Interactive 3D Viewport */}
      <div
        role="region"
        aria-label="Interactive 3D illustrative press tool manufacturing sequence"
        className="relative aspect-[16/11] w-full overflow-hidden rounded-[4px] border border-pure-white/18 bg-midnight-black sm:aspect-[16/10]"
      >
        {/* Top status bar */}
        <div className="pointer-events-none absolute top-3 right-3 left-3 z-20 flex items-center justify-between gap-2">
          <span className="rounded-[2px] border border-pure-white/25 bg-midnight-black/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-pure-white backdrop-blur-xs">
            Illustrative 3D Model
          </span>
          <span className="hidden rounded-[2px] border border-pure-white/18 bg-midnight-black/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-light-body sm:inline">
            Drag to rotate 360°
          </span>
        </div>

        {/* Canvas or Static Fallback */}
        {webglAvailable === false ? (
          fallback
        ) : shouldMountCanvas ? (
          <ManufacturingCanvas
            scrollProgressRef={scrollProgressRef}
            activeStageIndex={activeStageIndex}
            explodedOverride={explodedOverride}
            showHotspots={showHotspots}
            activeHotspotId={activeHotspot?.id ?? null}
            onSelectHotspot={setActiveHotspot}
            resetSignal={resetSignal}
            zoomSignal={zoomSignal}
            reducedMotion={reducedMotion}
            lowPower={lowPower}
            fallback={fallback}
          />
        ) : (
          fallback
        )}

        {/* Active Hotspot Info Callout */}
        {activeHotspot ? (
          <div
            role="status"
            aria-live="polite"
            className="absolute right-3 bottom-3 left-3 z-20 border border-metallic-silver/35 bg-midnight-navy/95 p-3.5 text-left backdrop-blur-sm sm:max-w-sm"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-red-text">
                  Component {activeHotspot.label}
                </p>
                <p className="font-display text-lg font-bold uppercase tracking-[0.04em] text-white">
                  {activeHotspot.title}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveHotspot(null)}
                aria-label="Close component detail"
                className="flex h-7 w-7 items-center justify-center border border-metallic-silver/25 text-metallic-silver hover:border-white hover:text-white"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-metallic-silver">
              {activeHotspot.description}
            </p>
          </div>
        ) : null}
      </div>

      {/* Control Toolbar — keeps mouse wheel page-scrolling completely untrapped */}
      <div
        role="toolbar"
        aria-label="3D model controls"
        className="flex flex-wrap items-center justify-between gap-2 rounded-[4px] border border-pure-white/15 bg-industrial-navy px-2.5 py-2"
      >
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={toggleExplode}
            aria-pressed={isExploded}
            className={cn(
              "inline-flex min-h-9 items-center gap-1.5 border px-2.5 text-[11px] font-semibold uppercase tracking-[0.1em] transition-colors",
              isExploded
                ? "border-industrial-red bg-industrial-red text-white"
                : "border-metallic-silver/30 text-metallic-silver hover:border-white hover:text-white",
            )}
          >
            <Layers className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{isExploded ? "Assembled" : "Exploded"}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              const nextShow = !showHotspots;
              setHotspotsState({ stage: activeStageIndex, show: nextShow });
              if (!nextShow) setActiveHotspot(null);
            }}
            aria-pressed={showHotspots}
            className={cn(
              "inline-flex min-h-9 items-center gap-1.5 border px-2.5 text-[11px] font-semibold uppercase tracking-[0.1em] transition-colors",
              showHotspots
                ? "border-white bg-deep-blue text-white"
                : "border-metallic-silver/30 text-metallic-silver hover:border-white hover:text-white",
            )}
          >
            <Info className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Hotspots</span>
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => handleZoom(-0.9)}
            aria-label="Zoom in"
            className="inline-flex h-9 w-9 items-center justify-center border border-metallic-silver/30 text-metallic-silver transition-colors hover:border-white hover:text-white"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => handleZoom(0.9)}
            aria-label="Zoom out"
            className="inline-flex h-9 w-9 items-center justify-center border border-metallic-silver/30 text-metallic-silver transition-colors hover:border-white hover:text-white"
          >
            <Minus className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={handleReset}
            aria-label="Reset model view"
            className="inline-flex min-h-9 items-center gap-1.5 border border-metallic-silver/30 px-2.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-metallic-silver transition-colors hover:border-white hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Reset</span>
          </button>
        </div>
      </div>

      <p className="text-[11px] leading-relaxed text-metallic-silver/85">
        Procedural die-set illustration — not a client-approved CAD/GLB model.
        Wheel scrolling moves the page normally; use drag to rotate and{" "}
        <span className="text-white">+/−</span> to zoom.
        {lowPower ? " Simplified rendering active for device performance." : ""}
      </p>
    </div>
  );
}
