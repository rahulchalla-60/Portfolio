import type { Ref } from "react";
import { shaderMaterial } from "@react-three/drei";
import { extend } from "@react-three/fiber";
import { Color } from "three";
import cubeVertexShader from "@/shaders/cube.vert.glsl";
import cubeFragmentShader from "@/shaders/cube.frag.glsl";

export const CubeMaterial = shaderMaterial(
  {
    uTime: 0,
    uColor: new Color("#7dd3fc"),
    uIntensity: 1.6,
  },
  cubeVertexShader,
  cubeFragmentShader
);

extend({ CubeMaterial });

declare global {
  namespace JSX {
    interface IntrinsicElements {
      cubeMaterial: {
        ref?: Ref<InstanceType<typeof CubeMaterial>>;
        uTime?: number;
        uColor?: Color | string;
        uIntensity?: number;
        attach?: string;
      };
    }
  }
}
