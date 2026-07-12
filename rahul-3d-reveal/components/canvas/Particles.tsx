"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Points, BufferGeometry, Float32BufferAttribute } from "three";
import { getSceneState } from "@/store/scene-store";

interface ParticlesProps {
  count: number;
}

export function Particles({ count }: ParticlesProps) {
  const pointsRef = useRef<Points>(null);

  const geometry = useMemo(() => {
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 70;
      positions[i * 3 + 1] = Math.random() * 25;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 70;
    }
    const geo = new BufferGeometry();
    geo.setAttribute("position", new Float32BufferAttribute(positions, 3));
    return geo;
  }, [count]);

  useFrame((state) => {
    const points = pointsRef.current;
    if (!points) return;
    const { reducedMotion } = getSceneState();
    if (reducedMotion) return;
    points.rotation.y = state.clock.elapsedTime * 0.01;
  });

  if (count === 0) return null;

  return (
    <points ref={pointsRef} geometry={geometry}>
      <pointsMaterial color="#FAFAFA" size={0.06} transparent opacity={0.35} sizeAttenuation />
    </points>
  );
}
