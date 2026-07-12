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
    const baseZ = settled ? 28 : 34;

    const parallaxStrength = reducedMotion ? 0 : 2;

    const targetX = mouse.x * parallaxStrength;
    const breathing = reducedMotion ? 0 : Math.sin(t * 0.3) * 0.5;
    const targetY = breathing - mouse.y * parallaxStrength;
    const targetZ = baseZ;

    camera.position.x = lerp(camera.position.x, targetX, 0.04);
    camera.position.y = lerp(camera.position.y, targetY, 0.04);
    camera.position.z = lerp(camera.position.z, targetZ, 0.04);

    camera.lookAt(0, 0, 0);
  });

  return null;
}
