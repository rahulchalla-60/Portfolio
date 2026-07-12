"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { getSceneState } from "@/store/scene-store";
import { lerp } from "@/utils/math";

/**
 * Owns all camera motion in one place so it never fights itself: orbit, idle
 * breathing, mouse parallax, and the settle-phase push-in are summed once per
 * frame rather than scattered across components each nudging the camera.
 */
export function CameraRig() {
  const { camera } = useThree();

  useFrame((state) => {
    const { stage, mouse, reducedMotion } = getSceneState();
    const t = state.clock.elapsedTime;

    const orbitSpeed = reducedMotion ? 0 : 0.06;
    const angle = t * orbitSpeed;

    const settled = stage === "settled" || stage === "scroll-released";
    const baseRadius = settled ? 42 : 58;
    const baseHeight = settled ? 30 : 42;

    const parallaxStrength = reducedMotion ? 0 : 4;

    const targetX = Math.sin(angle) * baseRadius + mouse.x * parallaxStrength;
    const targetZ = Math.cos(angle) * baseRadius;
    const breathing = reducedMotion ? 0 : Math.sin(t * 0.3) * 1.5;
    const targetY = baseHeight + breathing - mouse.y * (parallaxStrength * 0.5);

    camera.position.x = lerp(camera.position.x, targetX, 0.04);
    camera.position.y = lerp(camera.position.y, targetY, 0.04);
    camera.position.z = lerp(camera.position.z, targetZ, 0.04);

    camera.lookAt(0, settled ? 2 : 1, 0);
  });

  return null;
}
