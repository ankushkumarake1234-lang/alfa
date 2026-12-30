"use client";

import { useEffect, useMemo, useRef, type MutableRefObject } from "react";
import { useFrame } from "@react-three/fiber";
import { Html, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { DIE_ASSEMBLY_HOTSPOTS, type ModelHotspot } from "@/config/homepage";
import { createProceduralTextureSet } from "./textures";

const PILLAR_COORDS: readonly (readonly [number, number])[] = [
  [-1.24, -0.74],
  [1.24, -0.74],
  [-1.24, 0.74],
  [1.24, 0.74],
];

const SPRING_COORDS: readonly (readonly [number, number])[] = [
  [-0.86, -0.58],
  [0.86, -0.58],
  [-0.86, 0.58],
  [0.86, 0.58],
];

const BOLT_COORDS: readonly (readonly [number, number])[] = [
  [-1.52, -0.96],
  [1.52, -0.96],
  [-1.52, 0.96],
  [1.52, 0.96],
];

const PUNCH_COORDS: readonly (readonly [number, number])[] = [
  [-0.56, 0],
  [0, 0],
  [0.56, 0],
  [-0.28, 0.34],
  [0.28, -0.34],
];

function createCoilGeometry(): THREE.TubeGeometry {
  const points: THREE.Vector3[] = [];
  const turns = 5;
  const height = 0.56;
  const radius = 0.135;
  const segments = 64;

  for (let i = 0; i <= segments; i += 1) {
    const t = i / segments;
    const angle = t * Math.PI * 2 * turns;
    points.push(
      new THREE.Vector3(
        Math.cos(angle) * radius,
        t * height - height / 2,
        Math.sin(angle) * radius,
      ),
    );
  }

  const curve = new THREE.CatmullRomCurve3(points);
  return new THREE.TubeGeometry(curve, 64, 0.022, 8, false);
}

export interface DieAssemblyModelProps {
  scrollProgressRef: MutableRefObject<number>;
  explodedOverride: boolean | null;
  showHotspots: boolean;
  activeHotspotId: string | null;
  onSelectHotspot: (hotspot: ModelHotspot | null) => void;
  lowPower?: boolean;
  reducedMotion?: boolean;
}

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, value));
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

export function DieAssemblyModel({
  scrollProgressRef,
  explodedOverride,
  showHotspots,
  activeHotspotId,
  onSelectHotspot,
  lowPower = false,
  reducedMotion = false,
}: DieAssemblyModelProps) {
  const rootRef = useRef<THREE.Group>(null);
  const rawBlockRef = useRef<THREE.Group>(null);
  const blueprintRef = useRef<THREE.Group>(null);
  const machinedBaseRef = useRef<THREE.Group>(null);
  const dieMatrixRef = useRef<THREE.Group>(null);
  const pillarsRef = useRef<THREE.Group>(null);
  const springsRef = useRef<THREE.Group>(null);
  const stripperRef = useRef<THREE.Group>(null);
  const punchesRef = useRef<THREE.Group>(null);
  const upperHolderRef = useRef<THREE.Group>(null);
  const hotspotRefs = useRef<Array<THREE.Group | null>>([]);

  // Smoothed internal animation state (zero React re-renders inside useFrame)
  const animState = useRef({
    progress: 0,
    explode: 0,
  });

  const textures = useMemo(() => createProceduralTextureSet(), []);

  const materials = useMemo(() => {
    const rawSteel = new THREE.MeshStandardMaterial({
      color: "#767f8a",
      metalness: 0.85,
      roughness: 0.36,
      bumpMap: textures.steelBump,
      bumpScale: 0.014,
      roughnessMap: textures.steelRoughness,
      transparent: true,
      opacity: 1,
    });

    const groundSteel = new THREE.MeshStandardMaterial({
      color: "#b4bcc6",
      metalness: 0.9,
      roughness: 0.22,
      bumpMap: textures.steelBump,
      bumpScale: 0.008,
      roughnessMap: textures.steelRoughness,
      transparent: true,
      opacity: 1,
    });

    const darkToolSteel = new THREE.MeshStandardMaterial({
      color: "#383e46",
      metalness: 0.84,
      roughness: 0.28,
      bumpMap: textures.steelBump,
      bumpScale: 0.01,
      transparent: true,
      opacity: 1,
    });

    const chrome = new THREE.MeshStandardMaterial({
      color: "#dbe2e8",
      metalness: 0.98,
      roughness: 0.09,
    });

    const bronze = new THREE.MeshStandardMaterial({
      color: "#b48a53",
      metalness: 0.9,
      roughness: 0.26,
    });

    const industrialRed = new THREE.MeshStandardMaterial({
      color: "#f4c430",
      metalness: 0.5,
      roughness: 0.3,
    });

    const blueprintLine = new THREE.LineBasicMaterial({
      color: "#f4c430",
      transparent: true,
      opacity: 0,
    });

    const blueprintPlane = new THREE.MeshBasicMaterial({
      map: textures.blueprintGrid,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      depthWrite: false,
    });

    const cavityGlow = new THREE.MeshBasicMaterial({
      color: "#f4c430",
      transparent: true,
      opacity: 0.32,
    });

    return {
      rawSteel,
      groundSteel,
      darkToolSteel,
      chrome,
      bronze,
      industrialRed,
      blueprintLine,
      blueprintPlane,
      cavityGlow,
    };
  }, [textures]);

  // Separate mutable ref handle for imperative Three.js frame updates
  const materialsRef = useRef(materials);

  useEffect(() => {
    materialsRef.current = materials;
  }, [materials]);

  const coilGeometry = useMemo(() => createCoilGeometry(), []);
  const wireframeGeo = useMemo(() => {
    const box = new THREE.BoxGeometry(3.46, 1.38, 2.26);
    const edges = new THREE.EdgesGeometry(box);
    box.dispose();
    return edges;
  }, []);

  const dieMatrixWireGeo = useMemo(() => {
    const box = new THREE.BoxGeometry(1.9, 0.38, 1.24);
    const edges = new THREE.EdgesGeometry(box);
    box.dispose();
    return edges;
  }, []);

  useEffect(() => {
    return () => {
      textures.dispose();
      coilGeometry.dispose();
      wireframeGeo.dispose();
      dieMatrixWireGeo.dispose();
      Object.values(materials).forEach((m) => m.dispose());
    };
  }, [textures, coilGeometry, wireframeGeo, dieMatrixWireGeo, materials]);

  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const lerpSpeed = reducedMotion ? 18 : 6.5;

    animState.current.progress = THREE.MathUtils.damp(
      animState.current.progress,
      scrollProgressRef.current,
      lerpSpeed,
      dt,
    );

    const p = animState.current.progress;

    // Stage-based weights with manual Exploded/Assembled override support
    const forceAssembly = explodedOverride !== null;
    const rawVisibility = forceAssembly ? 0 : 1 - smoothstep(0.36, 0.52, p);
    const blueprintWeight = forceAssembly
      ? 0
      : smoothstep(0.14, 0.27, p) * (1 - smoothstep(0.46, 0.62, p));
    const machinedVisibility = forceAssembly ? 1 : smoothstep(0.35, 0.52, p);
    const assemblyPartsVisibility = forceAssembly
      ? 1
      : smoothstep(0.52, 0.68, p);

    const scrollExplode =
      smoothstep(0.55, 0.72, p) * (1 - smoothstep(0.79, 0.94, p));

    const targetExplode =
      explodedOverride === true
        ? 1
        : explodedOverride === false
          ? 0
          : scrollExplode;

    animState.current.explode = THREE.MathUtils.damp(
      animState.current.explode,
      targetExplode,
      reducedMotion ? 18 : 5.5,
      dt,
    );

    const ex = animState.current.explode;

    // Keep opaque meshes using hardware depth buffer when solid to avoid sorting artifacts
    const syncOpacity = (mat: THREE.MeshStandardMaterial, value: number) => {
      mat.opacity = value;
      const shouldBeTransparent = value < 0.99;
      if (mat.transparent !== shouldBeTransparent) {
        mat.transparent = shouldBeTransparent;
        mat.depthWrite = !shouldBeTransparent;
        mat.needsUpdate = true;
      }
    };

    // Subtle breathing rotation in finished stage (disabled for reduced-motion / low-power)
    if (rootRef.current && !reducedMotion && !lowPower) {
      rootRef.current.rotation.y =
        Math.sin(state.clock.elapsedTime * 0.22) * 0.045;
    } else if (rootRef.current) {
      rootRef.current.rotation.y = 0;
    }

    // Stage 1 Raw Steel Block
    const mats = materialsRef.current;
    if (rawBlockRef.current) {
      rawBlockRef.current.visible = rawVisibility > 0.01;
      const scale = 1 - (1 - rawVisibility) * 0.08;
      rawBlockRef.current.scale.set(scale, scale, scale);
      syncOpacity(mats.rawSteel, rawVisibility);
    }

    // Stage 2 Blueprint Drawing Overlays
    if (blueprintRef.current) {
      blueprintRef.current.visible = blueprintWeight > 0.01;
      mats.blueprintLine.opacity = blueprintWeight * 0.92;
      mats.blueprintPlane.opacity = blueprintWeight * 0.78;
      blueprintRef.current.position.y = -0.1 + (1 - blueprintWeight) * 0.18;
    }

    // Stage 3 Lower Machined Base & Die Matrix
    if (machinedBaseRef.current) {
      machinedBaseRef.current.visible = machinedVisibility > 0.01;
      machinedBaseRef.current.position.y = THREE.MathUtils.lerp(-0.78, -1.36, ex);
      const baseScale = THREE.MathUtils.lerp(0.92, 1, machinedVisibility);
      machinedBaseRef.current.scale.set(baseScale, baseScale, baseScale);
      syncOpacity(mats.darkToolSteel, machinedVisibility);
      syncOpacity(mats.groundSteel, machinedVisibility);
    }

    if (dieMatrixRef.current) {
      dieMatrixRef.current.visible = machinedVisibility > 0.01;
      dieMatrixRef.current.position.y = THREE.MathUtils.lerp(-0.34, -0.58, ex);
      mats.cavityGlow.opacity = 0.18 + blueprintWeight * 0.4;
    }

    // Stages 4 & 5 Full Assembly Components
    const showUpper = assemblyPartsVisibility > 0.01;
    const upperFactor = assemblyPartsVisibility;

    if (pillarsRef.current) {
      pillarsRef.current.visible = showUpper;
      pillarsRef.current.position.y = THREE.MathUtils.lerp(
        0.1,
        0.22 + (1 - upperFactor) * 0.8,
        ex,
      );
      const s = THREE.MathUtils.lerp(0.01, 1, upperFactor);
      pillarsRef.current.scale.set(1, s, 1);
    }

    if (springsRef.current) {
      springsRef.current.visible = showUpper;
      springsRef.current.position.y = THREE.MathUtils.lerp(0.04, 0.34, ex);
      const s = THREE.MathUtils.lerp(0.01, 1, upperFactor);
      springsRef.current.scale.set(s, s, s);
    }

    if (stripperRef.current) {
      stripperRef.current.visible = showUpper;
      stripperRef.current.position.y = THREE.MathUtils.lerp(
        0.16,
        0.92 + (1 - upperFactor) * 0.6,
        ex,
      );
    }

    if (punchesRef.current) {
      punchesRef.current.visible = showUpper;
      punchesRef.current.position.y = THREE.MathUtils.lerp(0.45, 1.38, ex);
    }

    if (upperHolderRef.current) {
      upperHolderRef.current.visible = showUpper;
      upperHolderRef.current.position.y = THREE.MathUtils.lerp(
        0.74,
        1.98 + (1 - upperFactor) * 0.5,
        ex,
      );
    }

    // Keep hotspots synced with exploded assembly positions
    DIE_ASSEMBLY_HOTSPOTS.forEach((spot, index) => {
      const group = hotspotRefs.current[index];
      if (!group) return;
      group.position.set(
        spot.position[0],
        THREE.MathUtils.lerp(
          spot.position[1],
          spot.position[1] + spot.explodedOffsetY * 0.65,
          ex,
        ),
        spot.position[2],
      );
    });
  });

  const castShadow = !lowPower;

  return (
    <group ref={rootRef} position={[0, -0.08, 0]}>
      {/* STAGE 1: Raw Tool Steel Billet */}
      <group ref={rawBlockRef} position={[0, -0.1, 0]}>
        <RoundedBox
          args={[3.3, 1.24, 2.1]}
          radius={0.05}
          smoothness={3}
          castShadow={castShadow}
          receiveShadow
          material={materials.rawSteel}
        />
      </group>

      {/* STAGE 2: Technical CAD Blueprint Overlay */}
      <group ref={blueprintRef} position={[0, -0.1, 0]}>
        <lineSegments geometry={wireframeGeo} material={materials.blueprintLine} />
        <lineSegments
          geometry={dieMatrixWireGeo}
          position={[0, 0.48, 0]}
          material={materials.blueprintLine}
        />
        {/* Projected orthographic datum grid beneath & behind billet */}
        <mesh
          rotation={[-Math.PI / 2, 0, 0]}
          position={[0, -0.82, 0]}
          material={materials.blueprintPlane}
        >
          <planeGeometry args={[4.8, 3.6]} />
        </mesh>
        <mesh
          position={[0, 0.3, -1.65]}
          material={materials.blueprintPlane}
        >
          <planeGeometry args={[4.8, 2.4]} />
        </mesh>
      </group>

      {/* STAGE 3+: Machined Lower Die Shoe */}
      <group ref={machinedBaseRef} position={[0, -0.78, 0]}>
        <RoundedBox
          args={[3.45, 0.42, 2.25]}
          radius={0.035}
          smoothness={3}
          castShadow={castShadow}
          receiveShadow
          material={materials.darkToolSteel}
        />
        {/* Raised machined mounting pads */}
        <RoundedBox
          args={[2.9, 0.08, 1.78]}
          radius={0.015}
          smoothness={2}
          position={[0, 0.22, 0]}
          receiveShadow
          material={materials.groundSteel}
        />
        {/* 4 Socket-head mounting bolts */}
        {BOLT_COORDS.map(([x, z], idx) => (
          <mesh
            key={`lower-bolt-${idx}`}
            position={[x, 0.23, z]}
            material={materials.chrome}
            castShadow={castShadow}
          >
            <cylinderGeometry args={[0.085, 0.085, 0.1, 16]} />
          </mesh>
        ))}
      </group>

      {/* STAGE 3+: Pocketed Die Matrix Block */}
      <group ref={dieMatrixRef} position={[0, -0.34, 0]}>
        <RoundedBox
          args={[1.88, 0.38, 1.24]}
          radius={0.02}
          smoothness={2}
          castShadow={castShadow}
          receiveShadow
          material={materials.groundSteel}
        />
        {/* Recessed forming/piercing pockets */}
        {PUNCH_COORDS.map(([x, z], idx) => (
          <mesh
            key={`die-pocket-${idx}`}
            position={[x, 0.195, z]}
            rotation={[-Math.PI / 2, 0, 0]}
            material={materials.darkToolSteel}
          >
            <circleGeometry args={[0.105, 20]} />
          </mesh>
        ))}
        {/* Subtle red precision datum frame */}
        <mesh
          position={[0, 0.198, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
          material={materials.cavityGlow}
        >
          <ringGeometry args={[0.72, 0.75, 4]} />
        </mesh>
      </group>

      {/* STAGE 4+: Hardened Chrome Guide Pillars */}
      <group ref={pillarsRef} position={[0, 0.1, 0]}>
        {PILLAR_COORDS.map(([x, z], idx) => (
          <group key={`pillar-${idx}`} position={[x, 0, z]}>
            <mesh material={materials.chrome} castShadow={castShadow}>
              <cylinderGeometry args={[0.105, 0.105, 1.56, 20]} />
            </mesh>
            {/* Oil lubrication groove */}
            <mesh position={[0, -0.18, 0]} material={materials.darkToolSteel}>
              <cylinderGeometry args={[0.11, 0.11, 0.03, 20]} />
            </mesh>
            {/* Stepped collar at base */}
            <mesh position={[0, -0.7, 0]} material={materials.bronze}>
              <cylinderGeometry args={[0.145, 0.145, 0.14, 20]} />
            </mesh>
          </group>
        ))}
      </group>

      {/* STAGE 4+: Industrial Red Die Coil Springs */}
      <group ref={springsRef} position={[0, 0.04, 0]}>
        {SPRING_COORDS.map(([x, z], idx) => (
          <mesh
            key={`spring-${idx}`}
            position={[x, 0, z]}
            geometry={coilGeometry}
            material={materials.industrialRed}
            castShadow={castShadow}
          />
        ))}
      </group>

      {/* STAGE 4+: Stripper Plate & Bronze Guide Bushings */}
      <group ref={stripperRef} position={[0, 0.16, 0]}>
        <RoundedBox
          args={[3.05, 0.24, 1.92]}
          radius={0.025}
          smoothness={2}
          castShadow={castShadow}
          receiveShadow
          material={materials.groundSteel}
        />
        {PILLAR_COORDS.map(([x, z], idx) => (
          <mesh
            key={`bushing-${idx}`}
            position={[x, 0.04, z]}
            material={materials.bronze}
            castShadow={castShadow}
          >
            <cylinderGeometry args={[0.16, 0.16, 0.34, 20]} />
          </mesh>
        ))}
      </group>

      {/* STAGE 4+: Hardened Punch Array */}
      <group ref={punchesRef} position={[0, 0.45, 0]}>
        {PUNCH_COORDS.map(([x, z], idx) => (
          <group key={`punch-${idx}`} position={[x, 0, z]}>
            <mesh material={materials.chrome} castShadow={castShadow}>
              <cylinderGeometry args={[0.072, 0.072, 0.58, 16]} />
            </mesh>
            <mesh position={[0, 0.24, 0]} material={materials.darkToolSteel}>
              <cylinderGeometry args={[0.115, 0.115, 0.12, 16]} />
            </mesh>
          </group>
        ))}
      </group>

      {/* STAGE 4+: Upper Punch Holder Plate & Press Shank */}
      <group ref={upperHolderRef} position={[0, 0.74, 0]}>
        <RoundedBox
          args={[3.42, 0.36, 2.22]}
          radius={0.035}
          smoothness={3}
          castShadow={castShadow}
          receiveShadow
          material={materials.darkToolSteel}
        />
        {/* Recessed bright top insert */}
        <RoundedBox
          args={[2.4, 0.06, 1.48]}
          radius={0.015}
          smoothness={2}
          position={[0, 0.2, 0]}
          receiveShadow
          material={materials.groundSteel}
        />
        {/* Central Press Mounting Shank */}
        <mesh
          position={[0, 0.49, 0]}
          material={materials.chrome}
          castShadow={castShadow}
        >
          <cylinderGeometry args={[0.26, 0.29, 0.56, 24]} />
        </mesh>
        {/* Red identification band */}
        <mesh position={[0, 0.66, 0]} material={materials.industrialRed}>
          <cylinderGeometry args={[0.275, 0.275, 0.065, 24]} />
        </mesh>
        {/* Upper mounting bolts */}
        {BOLT_COORDS.map(([x, z], idx) => (
          <mesh
            key={`upper-bolt-${idx}`}
            position={[x, 0.19, z]}
            material={materials.chrome}
          >
            <cylinderGeometry args={[0.08, 0.08, 0.09, 16]} />
          </mesh>
        ))}
      </group>

      {/* Interactive 3D Component Hotspots */}
      {showHotspots
        ? DIE_ASSEMBLY_HOTSPOTS.map((spot, index) => {
            const isSelected = activeHotspotId === spot.id;
            return (
              <group
                key={spot.id}
                ref={(el) => {
                  hotspotRefs.current[index] = el;
                }}
                position={[spot.position[0], spot.position[1], spot.position[2]]}
              >
                <Html center distanceFactor={8} zIndexRange={[10, 0]}>
                  <button
                    type="button"
                    onClick={() => onSelectHotspot(isSelected ? null : spot)}
                    aria-label={`Inspect component: ${spot.title}`}
                    aria-pressed={isSelected}
                    className={`flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border text-[11px] font-bold transition-transform duration-150 ${
                      isSelected
                        ? "scale-110 border-carbon-black bg-industrial-yellow text-carbon-black shadow-[0_0_0_4px_rgba(244,196,48,0.35)]"
                        : "border-industrial-yellow/90 bg-carbon-black/92 text-industrial-yellow hover:scale-110 hover:bg-industrial-yellow hover:text-carbon-black"
                    }`}
                  >
                    {spot.label}
                  </button>
                </Html>
              </group>
            );
          })
        : null}
    </group>
  );
}
