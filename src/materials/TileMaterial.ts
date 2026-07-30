import type { Ref } from "react";
import { shaderMaterial } from "@react-three/drei";
import { extend } from "@react-three/fiber";
import { Color } from "three";
import tileVertexShader from "@/shaders/tile.vert.glsl";
import tileFragmentShader from "@/shaders/tile.frag.glsl";

export const TileMaterial = shaderMaterial(
  {
    uTime: 0,
    uBaseColor: new Color("#FAFAFA"),
    uGlowColor: new Color("#7dd3fc"),
  },
  tileVertexShader,
  tileFragmentShader
);

extend({ TileMaterial });

declare global {
  namespace JSX {
    interface IntrinsicElements {
      tileMaterial: {
        ref?: Ref<InstanceType<typeof TileMaterial>>;
        uTime?: number;
        uBaseColor?: Color | string;
        uGlowColor?: Color | string;
        attach?: string;
      };
    }
  }
}
