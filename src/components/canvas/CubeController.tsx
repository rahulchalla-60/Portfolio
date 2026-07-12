"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Mesh, PointLight } from "three";
import { getSceneState } from "@/store/scene-store";
import "@/materials/CubeMaterial";
import type { CubeMaterial as CubeMaterialType } from "@/materials/CubeMaterial";

interface CubeControllerProps {
  columns: number;
  rows: number;
  spacing?: number;
}

/**
 * The cube is the animation's controller-actor: it sweeps a path across the grid,
 * and every other tile's ripple reads its position from the store rather than a
 * prop, since TileField never re-renders and can't receive updated props.
 */
export function CubeController({ columns, rows, spacing = 1.05 }: CubeControllerProps) {
  const meshRef = useRef<Mesh>(null);
  const lightRef = useRef<PointLight>(null);
  const materialRef = useRef<CubeMaterialType>(null);

  const rangeX = useMemo(() => columns * spacing * 0.42, [columns, spacing]);
  const rangeZ = useMemo(() => rows * spacing * 0.42, [rows, spacing]);

  useFrame((state, delta) => {
    const mesh = meshRef.current;
    if (!mesh) return;

    const { stage, setCubePosition, reducedMotion } = getSceneState();
    if (materialRef.current) materialRef.current.uTime = state.clock.elapsedTime;

    const active = stage === "cube-intro" || stage === "cube-traversal";
    mesh.visible = active;
    if (lightRef.current) lightRef.current.visible = active;
    if (!active) return;

    const t = state.clock.elapsedTime;
    const targetX = Math.sin(t * (reducedMotion ? 0.3 : 0.6)) * rangeX;
    const targetZ = (((t * 0.12) % 2) - 1) * rangeZ;

    mesh.position.x += (targetX - mesh.position.x) * 0.08;
    mesh.position.z += (targetZ - mesh.position.z) * 0.08;
    mesh.position.y = 6 + Math.sin(t * 2) * 0.4;

    if (!reducedMotion) {
      mesh.rotation.x += delta * 0.6;
      mesh.rotation.y += delta * 0.8;
    }

    setCubePosition(mesh.position.x, mesh.position.z);

    if (lightRef.current) {
      lightRef.current.position.copy(mesh.position);
    }
  });

  return (
    <mesh ref={meshRef} position={[0, 6, 0]} castShadow>
      <boxGeometry args={[1.4, 1.4, 1.4]} />
      <cubeMaterial ref={materialRef} uColor="#7dd3fc" uIntensity={1.6} />
      <pointLight ref={lightRef} color="#7dd3fc" intensity={4} distance={14} decay={2} />
    </mesh>
  );
}
