"use client";

import { Canvas } from "@react-three/fiber";
import { ACESFilmicToneMapping } from "three";
import { useSceneStore } from "@/store/scene-store";
import { TileField } from "./TileField";
import { CubeController } from "./CubeController";
import { CameraRig } from "./CameraRig";
import { Particles } from "./Particles";
import { PostFX } from "./PostFX";

export function Scene() {
  const performanceTier = useSceneStore((s) => s.performanceTier);

  return (
    <Canvas
      shadows={performanceTier.shadowsEnabled}
      dpr={performanceTier.pixelRatio}
      gl={{
        antialias: true,
        toneMapping: ACESFilmicToneMapping,
        toneMappingExposure: 1.1,
      }}
      camera={{ fov: 45, near: 0.1, far: 300, position: [0, 42, 58] }}
    >
      <color attach="background" args={["#09090B"]} />
      <fogExp2 attach="fog" args={["#09090B", 0.014]} />

      <ambientLight color="#404050" intensity={0.6} />
      <directionalLight
        color="#FAFAFA"
        intensity={1.1}
        position={[20, 40, 20]}
        castShadow={performanceTier.shadowsEnabled}
        shadow-mapSize={[1024, 1024]}
      />
      <directionalLight color="#7dd3fc" intensity={0.25} position={[-30, 10, -20]} />

      <TileField columns={performanceTier.columns} rows={performanceTier.rows} />
      <CubeController columns={performanceTier.columns} rows={performanceTier.rows} />
      <CameraRig />
      <Particles count={performanceTier.particlesEnabled ? performanceTier.particleCount : 0} />

      <PostFX bloomEnabled={performanceTier.bloomEnabled} />
    </Canvas>
  );
}
