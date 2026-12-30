"use client";

import {
  Component,
  type ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
  type MutableRefObject,
} from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Lightformer,
  OrbitControls,
} from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import * as THREE from "three";
import type { ModelHotspot } from "@/config/homepage";
import { DieAssemblyModel } from "./DieAssemblyModel";

const STAGE_CAMERA_PRESETS: readonly {
  position: readonly [number, number, number];
  target: readonly [number, number, number];
}[] = [
  { position: [5.4, 2.9, 5.2], target: [0, -0.05, 0] }, // 01 Raw material
  { position: [4.6, 3.6, 5.6], target: [0, 0.0, 0] }, // 02 Engineering design
  { position: [4.8, 2.4, 4.6], target: [0, -0.35, 0] }, // 03 Manufacturing
  { position: [6.3, 2.8, 6.2], target: [0, 0.25, 0] }, // 04 Assembly (exploded)
  { position: [5.0, 2.35, 4.9], target: [0, 0.12, 0] }, // 05 Finished product
];

interface CameraRigProps {
  activeStageIndex: number;
  resetSignal: number;
  zoomSignal: { id: number; delta: number };
  controlsRef: MutableRefObject<OrbitControlsImpl | null>;
  userInteractingRef: MutableRefObject<boolean>;
}

function CameraRig({
  activeStageIndex,
  resetSignal,
  zoomSignal,
  controlsRef,
  userInteractingRef,
}: CameraRigProps) {
  const { camera } = useThree();
  const desiredPos = useRef(new THREE.Vector3(5.4, 2.9, 5.2));
  const desiredTarget = useRef(new THREE.Vector3(0, -0.05, 0));
  const isTransitioning = useRef(true);
  const lastStage = useRef(activeStageIndex);
  const lastReset = useRef(resetSignal);
  const lastZoomId = useRef(zoomSignal.id);

  useEffect(() => {
    const preset =
      STAGE_CAMERA_PRESETS[activeStageIndex] ?? STAGE_CAMERA_PRESETS[0]!;
    if (
      lastStage.current !== activeStageIndex ||
      lastReset.current !== resetSignal
    ) {
      desiredPos.current.set(...preset.position);
      desiredTarget.current.set(...preset.target);
      isTransitioning.current = true;
      userInteractingRef.current = false;
      lastStage.current = activeStageIndex;
      lastReset.current = resetSignal;
    }
  }, [activeStageIndex, resetSignal, userInteractingRef]);

  useEffect(() => {
    if (zoomSignal.id === lastZoomId.current) return;
    lastZoomId.current = zoomSignal.id;
    const controls = controlsRef.current;
    const target = controls ? controls.target : desiredTarget.current;
    const offset = camera.position.clone().sub(target);
    const nextLength = THREE.MathUtils.clamp(
      offset.length() + zoomSignal.delta,
      3.4,
      10.5,
    );
    offset.setLength(nextLength);
    desiredPos.current.copy(target).add(offset);
    desiredTarget.current.copy(target);
    isTransitioning.current = true;
    userInteractingRef.current = false;
  }, [zoomSignal, camera, controlsRef, userInteractingRef]);

  useFrame((_, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const controls = controlsRef.current;
    if (!controls || userInteractingRef.current || !isTransitioning.current) {
      return;
    }

    camera.position.lerp(desiredPos.current, 1 - Math.exp(-4.5 * dt));
    controls.target.lerp(desiredTarget.current, 1 - Math.exp(-4.5 * dt));
    controls.update();

    if (
      camera.position.distanceTo(desiredPos.current) < 0.03 &&
      controls.target.distanceTo(desiredTarget.current) < 0.02
    ) {
      isTransitioning.current = false;
    }
  });

  return null;
}

class CanvasErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  componentDidCatch(): void {
    // Fallback rendered cleanly
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export interface ManufacturingCanvasProps {
  scrollProgressRef: MutableRefObject<number>;
  activeStageIndex: number;
  explodedOverride: boolean | null;
  showHotspots: boolean;
  activeHotspotId: string | null;
  onSelectHotspot: (hotspot: ModelHotspot | null) => void;
  resetSignal: number;
  zoomSignal: { id: number; delta: number };
  reducedMotion: boolean;
  lowPower: boolean;
  fallback: ReactNode;
}

export default function ManufacturingCanvas({
  scrollProgressRef,
  activeStageIndex,
  explodedOverride,
  showHotspots,
  activeHotspotId,
  onSelectHotspot,
  resetSignal,
  zoomSignal,
  reducedMotion,
  lowPower,
  fallback,
}: ManufacturingCanvasProps) {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const userInteractingRef = useRef(false);
  const [contextLost, setContextLost] = useState(false);

  const handleCreated = useCallback(
    ({ gl }: { gl: THREE.WebGLRenderer }) => {
      const canvas = gl.domElement;
      const onLost = (event: Event) => {
        event.preventDefault();
        setContextLost(true);
      };
      const onRestored = () => {
        setContextLost(false);
      };
      canvas.addEventListener("webglcontextlost", onLost, false);
      canvas.addEventListener("webglcontextrestored", onRestored, false);
    },
    [],
  );

  if (contextLost) {
    return <>{fallback}</>;
  }

  return (
    <CanvasErrorBoundary fallback={fallback}>
      <Canvas
        shadows={!lowPower}
        dpr={lowPower ? [1, 1.25] : [1, 1.75]}
        camera={{ position: [5.4, 2.9, 5.2], fov: 36, near: 0.1, far: 45 }}
        gl={{
          antialias: !lowPower,
          alpha: true,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.12,
        }}
        onCreated={handleCreated}
        className="h-full w-full touch-pan-y cursor-grab active:cursor-grabbing"
      >
        <color attach="background" args={["#151719"]} />
        <fog attach="fog" args={["#151719", 13, 26]} />

        {/* Brighter studio lighting rig for clear metallic geometry */}
        <ambientLight intensity={0.48} />
        <directionalLight
          position={[6, 8.5, 6]}
          intensity={2.9}
          color="#ffffff"
          castShadow={!lowPower}
          shadow-mapSize={[1024, 1024]}
          shadow-bias={-0.0005}
        />
        <directionalLight
          position={[-6, 5, -4]}
          intensity={1.5}
          color="#dbe2ea"
        />
        <pointLight
          position={[4.2, 2.0, -3.2]}
          intensity={14}
          distance={14}
          decay={2}
          color="#f4c430"
        />

        <Environment resolution={lowPower ? 128 : 256} frames={1}>
          <Lightformer
            form="rect"
            intensity={3.0}
            position={[0, 6, 2]}
            rotation={[Math.PI / 2, 0, 0]}
            scale={[11, 5, 1]}
            color="#f5f7fa"
          />
          <Lightformer
            form="rect"
            intensity={2.2}
            position={[-6, 2.5, 2]}
            rotation={[0, Math.PI / 2, 0]}
            scale={[9, 3.5, 1]}
            color="#e2e8f0"
          />
          <Lightformer
            form="rect"
            intensity={2.4}
            position={[6, 2, -2]}
            rotation={[0, -Math.PI / 2, 0]}
            scale={[8, 3, 1]}
            color="#ffffff"
          />
          <Lightformer
            form="ring"
            intensity={1.2}
            position={[0, 2.2, -6]}
            scale={4}
            color="#f4c430"
          />
        </Environment>

        <DieAssemblyModel
          scrollProgressRef={scrollProgressRef}
          explodedOverride={explodedOverride}
          showHotspots={showHotspots}
          activeHotspotId={activeHotspotId}
          onSelectHotspot={onSelectHotspot}
          lowPower={lowPower}
          reducedMotion={reducedMotion}
        />

        {!lowPower ? (
          <ContactShadows
            position={[0, -1.62, 0]}
            opacity={0.55}
            scale={9}
            blur={2.4}
            far={4.5}
            frames={1}
            color="#03050a"
          />
        ) : null}

        <gridHelper
          args={[12, 16, "#4d535c", "#2a2f36"]}
          position={[0, -1.64, 0]}
        />

        <OrbitControls
          ref={controlsRef}
          enableDamping
          dampingFactor={0.07}
          enablePan={false}
          enableZoom={false}
          rotateSpeed={0.75}
          minPolarAngle={0.22}
          maxPolarAngle={Math.PI * 0.56}
          onStart={() => {
            userInteractingRef.current = true;
          }}
        />

        <CameraRig
          activeStageIndex={activeStageIndex}
          resetSignal={resetSignal}
          zoomSignal={zoomSignal}
          controlsRef={controlsRef}
          userInteractingRef={userInteractingRef}
        />
      </Canvas>
    </CanvasErrorBoundary>
  );
}
