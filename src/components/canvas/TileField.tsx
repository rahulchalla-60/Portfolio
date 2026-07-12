"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { InstancedMesh, Object3D, InstancedBufferAttribute } from "three";
import { buildTileField } from "@/lib/build-tile-field";
import { getSceneState } from "@/store/scene-store";
import { clamp, easeOutBack } from "@/utils/math";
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

      let targetX = tile.home.x;
      let targetY = 0;
      let targetZ = tile.home.z;
      
      let targetRotX = 0;
      let targetRotY = 0;
      let targetRotZ = 0;
      
      let energy = 0;

      if (dissolving) {
        const release = clamp(scrollProgress * 2.2, 0, 1);
        targetY = tile.isLetter ? tile.target!.y * (1 - release) : 0;
        energy = tile.isLetter ? 1 - release : 0;
      } else if (assembling) {
        // Purely fall from above
        const startX = tile.home.x + Math.sin(tile.seed * 10) * 2; // Very slight horizontal drift
        // Local -Z is world UP.
        const startZ = tile.home.z - 60 - Math.abs(Math.sin(tile.seed * 7)) * 40; // Fall from very high above
        // Y is depth (towards camera). No deep scatter, just fall flat.
        const startY = tile.target!.y;
        
        // Random starting rotations
        const rotStartX = Math.sin(tile.seed * 2) * Math.PI * 3;
        const rotStartY = Math.cos(tile.seed * 3) * Math.PI * 3;
        const rotStartZ = Math.sin(tile.seed * 4) * Math.PI * 3;

        // Stagger fall from left to right (based on col)
        // columns is the total width. We normalize col to 0..1
        const normalizedCol = tile.gridIndex.col / columns;
        const delay = normalizedCol * 0.4; // 0 to 0.4 stagger
        
        const tileProgress = clamp((stageProgress - delay) * 1.6, 0, 1);
        const ease = easeOutBack(tileProgress);
        
        targetX = startX + (tile.home.x - startX) * ease;
        targetZ = startZ + (tile.home.z - startZ) * ease;
        targetY = startY + (tile.target!.y - startY) * ease + Math.sin(state.clock.elapsedTime * 2 + tile.seed) * 0.05 * ease;

        targetRotX = rotStartX * (1 - ease);
        targetRotY = rotStartY * (1 - ease);
        targetRotZ = rotStartZ * (1 - ease);
        
        energy = ease;
      }

      tile.current.x += (targetX - tile.current.x) * clamp(dt * 12, 0, 1);
      tile.current.y += (targetY - tile.current.y) * clamp(dt * 12, 0, 1);
      tile.current.z += (targetZ - tile.current.z) * clamp(dt * 12, 0, 1);
      
      tile.currentRotation[0] += (targetRotX - tile.currentRotation[0]) * clamp(dt * 10, 0, 1);
      tile.currentRotation[1] += (targetRotY - tile.currentRotation[1]) * clamp(dt * 10, 0, 1);
      tile.currentRotation[2] += (targetRotZ - tile.currentRotation[2]) * clamp(dt * 10, 0, 1);
      
      tile.energy += (energy - tile.energy) * clamp(dt * 8, 0, 1);

      dummy.position.set(tile.current.x, tile.current.y, tile.current.z);
      dummy.rotation.set(tile.currentRotation[0], tile.currentRotation[1], tile.currentRotation[2]);
      dummy.scale.setScalar(1);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      energyAttribute.setX(i, tile.energy);
    }

    mesh.instanceMatrix.needsUpdate = true;
    energyAttribute.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, tiles.length]} rotation={[Math.PI / 2, 0, 0]} castShadow receiveShadow>
      <boxGeometry args={[0.82, 0.16, 0.82]}>
        <primitive object={energyAttribute} attach="attributes-aEnergy" />
        <primitive object={seedAttribute} attach="attributes-aSeed" />
      </boxGeometry>
      <tileMaterial ref={materialRef} uBaseColor="#FAFAFA" uGlowColor="#7dd3fc" />
    </instancedMesh>
  );
}
