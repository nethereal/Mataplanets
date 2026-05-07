const vertexShader = `
varying vec2 vUv;
varying float vDistance;

void main() {
    vUv = uv;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    vDistance = -mvPosition.z;
}
`;

const fragmentShader = `
varying vec2 vUv;
varying float vDistance;

uniform float uTime;
uniform vec3 uColor;

// Simple 2D Noise
float noise(vec2 p) {
    return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
}

void main() {
    vec2 uv = vUv;
    
    // Animate noise for "deep sea clouds" / smoke
    float n = 0.0;
    n += noise(uv * 10.0 + uTime * 0.1) * 0.5;
    n += noise(uv * 20.0 - uTime * 0.05) * 0.25;
    
    // Circular mask
    float dist = distance(uv, vec2(0.5));
    float mask = smoothstep(0.5, 0.2, dist);
    
    // Depth fade
    float fade = smoothstep(80.0, 10.0, vDistance);
    
    gl_FragColor = vec4(uColor, n * mask * fade * 0.15);
}
`;

export { vertexShader, fragmentShader };
