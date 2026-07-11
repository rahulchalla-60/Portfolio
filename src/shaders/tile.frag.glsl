uniform vec3 uBaseColor;
uniform vec3 uGlowColor;

varying float vEnergy;
varying vec3 vNormalView;
varying vec3 vViewPosition;

void main() {
  vec3 normal = normalize(vNormalView);
  vec3 viewDir = normalize(vViewPosition);

  float fresnel = pow(1.0 - max(dot(normal, viewDir), 0.0), 2.5);

  vec3 baseColor = mix(uBaseColor, uGlowColor, clamp(vEnergy, 0.0, 1.0) * 0.55);
  vec3 rim = uGlowColor * fresnel * clamp(vEnergy, 0.0, 1.0) * 0.8;

  vec3 finalColor = baseColor + rim;

  gl_FragColor = vec4(finalColor, 1.0);
}
