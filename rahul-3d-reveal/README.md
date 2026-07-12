# RAHUL — 3D tile-reveal portfolio hero

A tile field assembles into a blocky, pixel-font "RAHUL" driven by a glowing
cube, then dissolves on scroll into a normal portfolio page. Built with
Next.js 15, React Three Fiber, and a Zustand store that keeps 10,000+
animated tiles off the React render cycle entirely.

## Install

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Project structure

```
rahul-3d-reveal/
├── app/
│   ├── layout.tsx          Root layout, Geist font loading
│   ├── page.tsx             Composes hero + content, scroll tracking
│   └── globals.css          Tailwind + base styles
├── components/
│   ├── HeroSection.tsx       Canvas mount + overlay content, kicks off timeline
│   ├── ContentSections.tsx  Projects / Skills / Contact, scroll-revealed
│   └── canvas/
│       ├── Scene.tsx         Canvas, lights, fog, composes everything below
│       ├── TileField.tsx     InstancedMesh of all tiles, animated in useFrame
│       ├── CubeController.tsx  Moves the glow cube, writes position to store
│       ├── CameraRig.tsx     Orbit, breathing, mouse parallax, settle zoom
│       ├── Particles.tsx     Floating dust
│       └── PostFX.tsx        Bloom, chromatic aberration, vignette
├── materials/
│   ├── TileMaterial.ts       Tile shader material (drei shaderMaterial)
│   └── CubeMaterial.ts       Cube glow shader material
├── shaders/
│   ├── tile.vert.glsl / tile.frag.glsl
│   └── cube.vert.glsl / cube.frag.glsl
├── animations/
│   └── timeline.ts          anime.js timeline driving stage/progress in the store
├── store/
│   └── scene-store.ts        Zustand store — the single source every component reads
├── hooks/
│   ├── useMousePosition.ts
│   ├── useReducedMotion.ts
│   └── useScrollProgress.ts
├── lib/
│   ├── pixel-font.ts         5x7 bitmap definitions for R A H U L
│   ├── build-tile-field.ts   Builds the full tile array once
│   └── performance-tier.ts   Device capability → tile count / pixel ratio / FX
├── types/
│   ├── tile.ts, cube.ts, scene.ts
└── utils/
    └── math.ts               lerp, easing, grid-to-world
```

## Dependency list

- `next`, `react`, `react-dom` — app framework
- `three`, `@react-three/fiber`, `@react-three/drei` — WebGL scene
- `@react-three/postprocessing`, `postprocessing` — bloom/vignette/chromatic aberration
- `animejs` — reveal-sequence timeline (organic easing, not raw CSS transitions)
- `framer-motion` — DOM-level fades for hero copy and scroll-revealed sections
- `zustand` — cross-component state without re-render storms
- `geist` — Vercel's Geist Sans/Mono, used for all UI typography
- `raw-loader` (dev) — lets Next's webpack config import `.glsl` files as strings

## Why it's structured this way

- **Tiles are never React state.** `TileField` builds a plain array once with
  `useMemo`, then mutates the `InstancedMesh` buffers directly inside
  `useFrame`. With 10,000+ tiles, routing that through `setState` would
  re-render the component tree 60 times a second.
- **Zustand instead of props for cross-tree communication.** The cube's
  position needs to reach `TileField`, and stage/progress needs to reach
  `CameraRig`, `TileField`, and DOM overlays — all without forcing re-renders.
  Every `useFrame` reads via `getState()`, never the reactive hook form.
- **The pixel font is the single source of truth for the letter shape.**
  `lib/pixel-font.ts` defines RAHUL as a 5×7 bitmap; `build-tile-field.ts`
  maps that bitmap onto the grid once. Change the word, add italics, or
  adjust letter spacing entirely in that one file.
- **anime.js drives a plain object, not Three.js objects.** The timeline
  animates `{ value: 0 → 1 }` per stage and pushes it into the store on
  `update`. This keeps anime.js decoupled from the renderer — it could just
  as easily drive a Canvas 2D or SVG scene later.

## Performance tiers

`lib/performance-tier.ts` runs a synchronous heuristic on mount
(`hardwareConcurrency`, `deviceMemory`, viewport size, pointer coarseness)
and returns one of three tiers:

| Tier | Grid | Pixel ratio | Shadows | Bloom | Particles |
|------|------|-------------|---------|-------|-----------|
| low  | 36×36 | 1x | off | off | off |
| mid  | 70×70 | 1.5x | on | on | 300 |
| high | 110×110 | 2x | on | on | 800 |

`prefers-reduced-motion` is handled separately (`useReducedMotion.ts`) and
short-circuits the whole timeline straight to the settled, fully-formed name
with camera orbit and cube sweep disabled.

## Optimization tips

- If you raise tile count past ~15,000, move the per-tile ripple math
  (currently JS in `TileField`'s `useFrame`) into the vertex shader — pass
  cube position as a uniform instead of computing displacement on the CPU.
- `mesh.instanceMatrix.needsUpdate = true` every frame is the main cost at
  high tile counts. Once tiles reach `"settled"` phase and stop moving, skip
  the matrix rewrite entirely and only update it again when `scrollProgress`
  changes.
- Bloom's mipmapBlur is enabled for quality; drop it (`mipmapBlur={false}`)
  on mid-tier if you see frame drops on integrated GPUs.
- Consider `<Bvh>` or manual frustum culling from drei if you extend the
  grid beyond what fits in the camera's view — currently the whole grid is
  always in view so culling isn't wired in.

## Deployment (Vercel)

```bash
npm i -g vercel
vercel
```

Or connect the GitHub repo at vercel.com/new — zero config needed, Next.js
is auto-detected. No environment variables are required for this project.

## Future enhancements

- **Audio**: a low, subtle drone that swells as the cube approaches, using
  Tone.js gated behind a mute toggle (autoplay-audio policies mean this
  needs a user gesture to start).
- **Physics**: swap the hand-rolled ripple math for `@react-three/rapier` so
  tiles genuinely collide and settle rather than lerping to fixed targets.
- **Real vector-glyph mode**: keep the pixel font as the default, but add an
  `opentype.js`-based path sampler as an alternate "smooth" mode for names
  that don't suit blocky pixels.
- **WebGPU renderer**: `three`'s WebGPU backend would let the ripple and
  assembly math move fully onto the GPU via compute shaders once it's
  stable enough for production use.
