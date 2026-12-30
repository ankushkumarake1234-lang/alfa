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
    <div className="flex h-full w-full items-center justify-center bg-carbon-black">
      <p className="text-xs font-medium text-light-text">
        Loading 3D scene…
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
    <div className="relative h-full w-full overflow-hidden bg-carbon-black">
      <Image
        src="/images/services/press-tools.jpg"
        alt="Static fallback visual of an illustrative press tool assembly"
        fill
        sizes="(min-width: 1024px) 46vw, 100vw"
        className="object-cover opacity-85"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-carbon-black via-carbon-black/30 to-transparent"
      />
      <div className="absolute right-5 bottom-5 left-5 space-y-1">
        <p className="font-display text-xl font-bold text-pure-white">
          {stageNumber} · {stageTitle}
        </p>
        <p className="text-xs text-light-text">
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

  // Derive stage-scoped overrides cleanly without effects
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
    <div ref={containerRef} className="w-full space-y-3.5">
      {/* 24px Rounded Interactive 3D Container */}
      <div
        role="region"
        aria-label="Interactive 3D illustrative press tool manufacturing sequence"
        className="relative aspect-[16/11] w-full overflow-hidden rounded-[24px] border border-pure-white/15 bg-carbon-black shadow-[0_18px_42px_rgba(0,0,0,0.35)] sm:aspect-[16/10]"
      >
        <div className="pointer-events-none absolute top-4 right-4 left-4 z-20 flex items-center justify-between gap-2">
          <span className="rounded-full bg-carbon-black/80 px-3 py-1 text-[11px] font-medium text-pure-white backdrop-blur-xs">
            Illustrative 3D model
          </span>
          <span className="hidden rounded-full bg-carbon-black/75 px-3 py-1 text-[11px] text-light-text sm:inline">
            Drag to rotate
          </span>
        </div>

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

        {activeHotspot ? (
          <div
            role="status"
            aria-live="polite"
            className="absolute right-4 bottom-4 left-4 z-20 rounded-[16px] border border-industrial-yellow/45 bg-carbon-black/95 p-4 text-left backdrop-blur-sm sm:max-w-sm"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold text-industrial-yellow">
                  Component {activeHotspot.label}
                </p>
                <p className="font-display text-lg font-semibold text-pure-white">
                  {activeHotspot.title}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveHotspot(null)}
                aria-label="Close component detail"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-pure-white/25 text-light-text hover:border-industrial-yellow hover:text-pure-white"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-light-text">
              {activeHotspot.description}
            </p>
          </div>
        ) : null}
      </div>

      {/* Contemporary Pill Controls */}
      <div
        role="toolbar"
        aria-label="3D model controls"
        className="flex flex-wrap items-center justify-between gap-2 rounded-full border border-pure-white/12 bg-carbon-black px-3 py-2"
      >
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={toggleExplode}
            aria-pressed={isExploded}
            className={cn(
              "inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full px-3.5 text-xs font-semibold transition-colors",
              isExploded
                ? "bg-industrial-yellow text-carbon-black"
                : "bg-pure-white/10 text-pure-white hover:bg-pure-white/20",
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
              "inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full px-3.5 text-xs font-semibold transition-colors",
              showHotspots
                ? "bg-industrial-yellow text-carbon-black"
                : "bg-pure-white/10 text-pure-white hover:bg-pure-white/20",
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
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-pure-white/10 text-pure-white transition-colors hover:bg-industrial-yellow hover:text-carbon-black"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => handleZoom(0.9)}
            aria-label="Zoom out"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-pure-white/10 text-pure-white transition-colors hover:bg-industrial-yellow hover:text-carbon-black"
          >
            <Minus className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={handleReset}
            aria-label="Reset model view"
            className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full bg-pure-white/10 px-3.5 text-xs font-semibold text-pure-white transition-colors hover:bg-industrial-yellow hover:text-carbon-black"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Reset</span>
          </button>
        </div>
      </div>

      <p className="text-xs leading-relaxed text-light-text/85">
        Procedural die-set illustration — not a client-approved CAD/GLB model.
        Wheel scrolling moves the page normally; drag to rotate and use +/− to
        zoom.
        {lowPower ? " Simplified rendering active for device performance." : ""}
      </p>
    </div>
  );
}
