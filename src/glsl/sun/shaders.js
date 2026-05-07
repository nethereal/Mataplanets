const vertexShader = `
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vPosition;

void main() {
    vUv = uv;
    vPosition = position;
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const fragmentShader = `
uniform float uTime;
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vPosition;

// Robust, high-performance noise
float hash(vec3 p) {
    p = fract(p * 0.3183099 + .1);
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}

float noise(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(hash(i + vec3(0, 0, 0)), hash(i + vec3(1, 0, 0)), f.x),
                   mix(hash(i + vec3(0, 1, 0)), hash(i + vec3(1, 1, 0)), f.x), f.y),
               mix(mix(hash(i + vec3(0, 0, 1)), hash(i + vec3(1, 0, 1)), f.x),
                   mix(hash(i + vec3(0, 1, 1)), hash(i + vec3(1, 1, 1)), f.x), f.y), f.z);
}

void main() {
    // Dynamic plasma layers
    float n = noise(vPosition * 0.08 + uTime * 0.2);
    n += 0.5 * noise(vPosition * 0.15 - uTime * 0.1);
    
    // Core thermal colors
    vec3 color = mix(vec3(0.9, 0.2, 0.0), vec3(1.0, 0.6, 0.1), n);
    color += mix(vec3(0.0), vec3(1.0, 0.9, 0.4), pow(n, 4.0));
    
    // Fresnel Rim Glow
    float fresnel = pow(1.0 - max(0.0, dot(vNormal, vec3(0, 0, 1.0))), 2.5);
    color += vec3(1.0, 0.5, 0.2) * fresnel * 2.0;
    
    // Solar Flares
    float flares = pow(noise(vPosition * 0.05 + uTime * 0.1), 3.0);
    color += vec3(1.0, 0.3, 0.0) * flares * 3.0;

    gl_FragColor = vec4(color, 1.0);
}
`
;

export { vertexShader, fragmentShader };
