# 3D Components (`src/components/three`)

Phase 1 provides `SceneContainer.tsx` as a client-only, reduced-motion-aware mount shell.

In Phase 2, add:
- Dynamically imported React Three Fiber `<Canvas>` (`next/dynamic` with `ssr: false`)
- Error boundary + WebGL context-loss fallback
- Draco-compressed `.glb` loaders from `public/models/`
- Realistic studio/HDRI lighting tuned to the Midnight Navy / Metallic Silver / Industrial Red palette
- Cleanup and disposal of geometries, materials, and textures
