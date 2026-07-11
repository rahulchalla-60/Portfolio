import { Vector3 } from "three";

export interface CubeControllerState {
  position: Vector3;
  path: Vector3[];
  pathProgress: number;
  color: [number, number, number];
  glowIntensity: number;
  influenceRadius: number;
}
