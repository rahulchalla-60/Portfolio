attribute float aEnergy;
attribute float aSeed;

uniform float uTime;

varying float vEnergy;
varying vec3 vNormalView;
varying vec3 vViewPosition;

void main() {
  vEnergy = aEnergy;

  vec3 transformed = position;

  // Subtle organic wobble scaled by energy so only active tiles visibly breathe —
  // dormant ground tiles stay still to keep the base field calm.
  float wobble = sin(uTime * 2.0 + aSeed * 6.2831) * 0.015 * aEnergy;
  transformed.y += wobble;

  vec4 mvPosition = instanceMatrix * vec4(transformed, 1.0);
  mvPosition = modelViewMatrix * mvPosition;

  vNormalView = normalize(normalMatrix * mat3(instanceMatrix) * normal);
  vViewPosition = -mvPosition.xyz;

  gl_Position = projectionMatrix * mvPosition;
}
