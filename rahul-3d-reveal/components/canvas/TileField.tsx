"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { InstancedMesh, Object3D, InstancedBufferAttribute } from "three";
import { buildTileField } from "@/lib/build-tile-field";
import { getSceneState } from "@/store/scene-store";
import { clamp } from "@/utils/math";
import "@/materials/TileMaterial";
import type { TileMaterial as TileMaterialType } from "@/materials/TileMaterial";

interface TileFieldProps {
  columns: number;
  rows: number;
  spacing?: number;
}

const dummy = new Object3D();

/**
 * Owns the full tile array as a plain mutable array (NOT React state) — with
 * 10,000+ tiles, routing per-frame position updates through React would tank
 * performance. Instead we mutate the InstancedMesh buffers directly in useFrame,
 * reading global phase/cube data from the Zustand store via getState() so this
 * component never re-renders after mount.
 */
export function TileField({ columns, rows, spacing = 1.05 }: TileFieldProps) {
  const meshRef = useRef<InstancedMesh>(null);
  const materialRef = useRef<TileMaterialType>(null);

  const tiles = useMemo(
    () => buildTileField({ columns, rows, spacing, tileSize: 0.82 }),
    [columns, rows, spacing]
  );

  const energyAttribute = useMemo(
    () => new InstancedBufferAttribute(new Float32Array(tiles.length), 1),
    [tiles.length]
  );
  const seedAttribute = useMemo(
    () => new InstancedBufferAttribute(new Float32Array(tiles.map((t) => t.seed)), 1),
    [tiles]
  );

  useFrame((state, delta) => {
    const mesh = meshRef.current;
    const material = materialRef.current;
    if (!mesh) return;

    if (material) material.uTime = state.clock.elapsedTime;

    const { stage, stageProgress, reducedMotion } = getSceneState();
    const dt = reducedMotion ? Math.min(delta, 0.016) : delta;
    const elapsedMs = state.clock.elapsedTime * 1000;

    const assembling = stage === "assembly" || stage === "settled" || stage === "scroll-released";
    const dissolving = stage === "scroll-released";
    const scrollProgress = getSceneState().scrollProgress;

    for (let i = 0; i < tiles.length; i++) {
      const tile = tiles[i];
      if (!tile) continue;

      let targetY = 0;
      let energy = 0;

      if (dissolving) {
        // Scroll releases the letters back toward the ground as the portfolio content takes over.
        const release = clamp(scrollProgress * 2.2, 0, 1);
        targetY = tile.isLetter ? tile.target!.y * (1 - release) : 0;
        energy = tile.isLetter ? 1 - release : 0;
      } else if (assembling) {
        const ease = 1 - Math.pow(1 - clamp(stageProgress, 0, 1), 3);
        if (tile.isLetter) {
          targetY = tile.target!.y * ease + Math.sin(state.clock.elapsedTime * 2 + tile.seed) * 0.05 * ease;
          energy = ease;
        } else {
          targetY = Math.sin(state.clock.elapsedTime * 1.2 + tile.seed) * 0.03 * (1 - ease * 0.7);
          energy = 0;
        }
      } else if (stage === "cube-traversal" || stage === "cube-intro") {
        const cubePos = getSceneState().cubePosition;
        const dx = tile.home.x - cubePos.x;
        const dz = tile.home.z - cubePos.z;
        const dist = Math.sqrt(dx * dx + dz * dz);
        if (elapsedMs > tile.activationDelay && dist < 9) {
          const local = (elapsedMs - tile.activationDelay) * 0.004;
          const wave = Math.sin(local * 3 - dist * 0.3) * Math.exp(-local * 0.6) * Math.exp(-dist * 0.08);
          targetY = Math.max(0, wave) * 2.2;
          energy = clamp(Math.abs(wave), 0, 1);
        }
        targetY += Math.sin(state.clock.elapsedTime * 1.5 + tile.seed) * 0.02;
      }

      tile.current.y += (targetY - tile.current.y) * clamp(dt * 12, 0, 1);
      tile.energy += (energy - tile.energy) * clamp(dt * 8, 0, 1);

      dummy.position.set(tile.home.x, tile.current.y, tile.home.z);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.setScalar(1);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      energyAttribute.setX(i, tile.energy);
    }

    mesh.instanceMatrix.needsUpdate = true;
    energyAttribute.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, tiles.length]} castShadow receiveShadow>
      <boxGeometry args={[0.82, 0.16, 0.82]}>
        <primitive object={energyAttribute} attach="attributes-aEnergy" />
        <primitive object={seedAttribute} attach="attributes-aSeed" />
      </boxGeometry>
      <tileMaterial ref={materialRef} uBaseColor="#FAFAFA" uGlowColor="#7dd3fc" />
    </instancedMesh>
  );
}
