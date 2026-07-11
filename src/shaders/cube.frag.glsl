uniform vec3 uColor;
uniform float uTime;
uniform float uIntensity;

varying vec3 vNormalView;
varying vec3 vViewPosition;

void main() {
  vec3 normal = normalize(vNormalView);
  vec3 viewDir = normalize(vViewPosition);

  float fresnel = pow(1.0 - max(dot(normal, viewDir), 0.0), 1.8);
  float pulse = 0.85 + 0.15 * sin(uTime * 3.0);

  vec3 core = uColor * uIntensity * pulse;
  vec3 rim = uColor * fresnel * 1.5;

  gl_FragColor = vec4(core + rim, 1.0);
}
