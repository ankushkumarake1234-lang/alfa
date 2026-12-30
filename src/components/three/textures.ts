"use client";

import * as THREE from "three";

export interface ProceduralTextureSet {
  steelBump: THREE.CanvasTexture;
  steelRoughness: THREE.CanvasTexture;
  blueprintGrid: THREE.CanvasTexture;
  dispose: () => void;
}

function createBrushedCanvas(size: number, contrast: number, base: number): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;

  ctx.fillStyle = `rgb(${base}, ${base}, ${base})`;
  ctx.fillRect(0, 0, size, size);

  // Deterministic pseudo-random streaks for consistent machined surface grain
  let seed = 4219;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let y = 0; y < size; y += 1) {
    const shade = Math.max(
      0,
      Math.min(255, Math.round(base + (rand() - 0.5) * contrast)),
    );
    ctx.fillStyle = `rgba(${shade}, ${shade}, ${shade}, 0.55)`;
    ctx.fillRect(0, y, size, 1);
  }

  for (let i = 0; i < 420; i += 1) {
    const x = rand() * size;
    const y = rand() * size;
    const w = 36 + rand() * 140;
    const shade = Math.max(
      0,
      Math.min(255, Math.round(base + (rand() - 0.45) * contrast * 1.4)),
    );
    ctx.fillStyle = `rgba(${shade}, ${shade}, ${shade}, 0.35)`;
    ctx.fillRect(x, y, w, 1);
  }

  return canvas;
}

function createBlueprintCanvas(size: number): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;

  ctx.clearRect(0, 0, size, size);

  // Minor grid
  ctx.strokeStyle = "rgba(161, 169, 179, 0.22)";
  ctx.lineWidth = 1;
  const minor = size / 16;
  for (let i = 0; i <= 16; i += 1) {
    const p = i * minor;
    ctx.beginPath();
    ctx.moveTo(p, 0);
    ctx.lineTo(p, size);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, p);
    ctx.lineTo(size, p);
    ctx.stroke();
  }

  // Major crosshair grid
  ctx.strokeStyle = "rgba(125, 195, 255, 0.48)";
  ctx.lineWidth = 2;
  const major = size / 4;
  for (let i = 0; i <= 4; i += 1) {
    const p = i * major;
    ctx.beginPath();
    ctx.moveTo(p, 0);
    ctx.lineTo(p, size);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, p);
    ctx.lineTo(size, p);
    ctx.stroke();
  }

  // Central concentric datum rings (pure geometric CAD motif — no fake specs)
  const cx = size / 2;
  const cy = size / 2;
  ctx.strokeStyle = "rgba(255, 255, 255, 0.42)";
  ctx.lineWidth = 1.5;
  ctx.setLineDash([8, 6]);
  ctx.beginPath();
  ctx.arc(cx, cy, size * 0.34, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.strokeStyle = "rgba(210, 31, 43, 0.88)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx - 26, cy);
  ctx.lineTo(cx + 26, cy);
  ctx.moveTo(cx, cy - 26);
  ctx.lineTo(cx, cy + 26);
  ctx.stroke();

  // Corner registration brackets
  const m = 18;
  const b = 34;
  ctx.strokeStyle = "rgba(255, 255, 255, 0.75)";
  ctx.lineWidth = 3;
  [
    [m, m + b, m, m, m + b, m],
    [size - m - b, m, size - m, m, size - m, m + b],
    [m, size - m - b, m, size - m, m + b, size - m],
    [size - m - b, size - m, size - m, size - m, size - m, size - m - b],
  ].forEach(([x1, y1, x2, y2, x3, y3]) => {
    ctx.beginPath();
    ctx.moveTo(x1!, y1!);
    ctx.lineTo(x2!, y2!);
    ctx.lineTo(x3!, y3!);
    ctx.stroke();
  });

  return canvas;
}

export function createProceduralTextureSet(): ProceduralTextureSet {
  const bumpCanvas = createBrushedCanvas(512, 70, 128);
  const roughCanvas = createBrushedCanvas(512, 55, 110);
  const blueprintCanvas = createBlueprintCanvas(512);

  const steelBump = new THREE.CanvasTexture(bumpCanvas);
  steelBump.wrapS = THREE.RepeatWrapping;
  steelBump.wrapT = THREE.RepeatWrapping;
  steelBump.repeat.set(2, 2);

  const steelRoughness = new THREE.CanvasTexture(roughCanvas);
  steelRoughness.wrapS = THREE.RepeatWrapping;
  steelRoughness.wrapT = THREE.RepeatWrapping;
  steelRoughness.repeat.set(2, 2);

  const blueprintGrid = new THREE.CanvasTexture(blueprintCanvas);
  blueprintGrid.colorSpace = THREE.SRGBColorSpace;
  blueprintGrid.anisotropy = 4;

  return {
    steelBump,
    steelRoughness,
    blueprintGrid,
    dispose: () => {
      steelBump.dispose();
      steelRoughness.dispose();
      blueprintGrid.dispose();
    },
  };
}
