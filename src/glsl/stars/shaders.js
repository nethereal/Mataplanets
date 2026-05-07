const vertexShader = `
attribute float aSize;
attribute vec3 aColor;
attribute float aOffset;
varying vec3 vColor;
varying float vOffset;

void main() {
    vColor = aColor;
    vOffset = aOffset;
    
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    
    // 2x Increase: Doubled the base point size and scaling factor
    gl_PointSize = aSize * (200.0 / pow(-mvPosition.z, 0.45));
}
`;

const fragmentShader = `
varying vec3 vColor;
varying float vOffset;
uniform float uTime;

void main() {
    float dist = distance(gl_PointCoord, vec2(0.5));
    
    // Sharp core with soft Gaussian falloff
    float glow = exp(-dist * 10.0);
    float core = smoothstep(0.12, 0.0, dist);
    
    float t = uTime * 2.5 + vOffset * 100.0;
    float twinkle = 0.75 + 0.25 * sin(t);
    
    vec3 colorShift = vec3(0.9, 0.95, 1.0) * (1.0 - twinkle) + vColor * twinkle;
    
    vec3 finalColor = colorShift * (core * 1.8 + glow * 0.8) * twinkle;
    gl_FragColor = vec4(finalColor, (core + glow * 0.4) * twinkle);
}
`;

const sunGlowVertex = `
varying vec3 vWorldPosition;

void main() {
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vWorldPosition = worldPosition.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
}
`;

const sunGlowFragment = `
uniform vec3 uColor;
uniform vec3 uSunPos;
uniform float uGlowRadius;
varying vec3 vWorldPosition;

void main() {
    float dist = distance(vWorldPosition, uSunPos);
    float intensity = pow(1.0 - smoothstep(400.0, uGlowRadius, dist), 2.5);
    gl_FragColor = vec4(uColor, intensity * 0.5);
}
`;

const ringVertex = `
varying vec2 vUv;
void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const ringFragment = `
varying vec2 vUv;
uniform sampler2D uNoise;

void main() {
    // Convert square UV to radial distance
    float dist = distance(vUv, vec2(0.5)) * 2.0;
    
    // Saturn's Ring Bands (Procedural)
    float bands = sin(dist * 120.0) * 0.1 + 0.9;
    bands *= sin(dist * 45.0) * 0.15 + 0.85;
    
    // Gaps (Cassini Division etc)
    float mask = smoothstep(0.4, 0.42, dist) * (1.0 - smoothstep(0.95, 1.0, dist));
    float cassini = 1.0 - (smoothstep(0.65, 0.67, dist) * (1.0 - smoothstep(0.69, 0.71, dist)));
    
    vec3 ringColor = vec3(0.8, 0.75, 0.65) * bands * cassini;
    gl_FragColor = vec4(ringColor, mask * cassini * 0.8);
}
`;

export { vertexShader, fragmentShader, sunGlowVertex, sunGlowFragment, ringVertex, ringFragment };
