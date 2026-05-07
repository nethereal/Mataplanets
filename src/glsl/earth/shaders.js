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

float hash(float n) { return fract(sin(n) * 43758.5453123); }
float noise(vec3 x) {
    vec3 p = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    float n = p.x + p.y * 57.0 + 113.0 * p.z;
    return mix(mix(mix(hash(n + 0.0), hash(n + 1.0), f.x),
                   mix(hash(n + 57.0), hash(n + 58.0), f.x), f.y),
               mix(mix(hash(n + 113.0), hash(n + 114.0), f.x),
                   mix(hash(n + 170.0), hash(n + 171.0), f.x), f.y), f.z);
}

void main() {
    // Ocean/Land noise
    float n = noise(vPosition * 0.1);
    n += 0.5 * noise(vPosition * 0.5);
    
    vec3 oceanColor = vec3(0.05, 0.15, 0.4);
    vec3 landColor = vec3(0.1, 0.3, 0.1);
    
    vec3 baseColor = mix(oceanColor, landColor, smoothstep(0.4, 0.6, n));
    
    // Cloud noise
    float clouds = noise(vPosition * 0.2 + uTime * 0.05);
    clouds += 0.5 * noise(vPosition * 0.4 - uTime * 0.02);
    clouds = smoothstep(0.5, 0.8, clouds);
    
    vec3 color = mix(baseColor, vec3(0.9, 0.9, 1.0), clouds);
    
    // Simple lighting (Sun is at 0,0,0)
    vec3 lightDir = normalize(-vPosition); // Direction to Sun
    float diff = max(0.2, dot(vNormal, lightDir));
    
    gl_FragColor = vec4(color * diff, 1.0);
}
`;

export { vertexShader, fragmentShader };
