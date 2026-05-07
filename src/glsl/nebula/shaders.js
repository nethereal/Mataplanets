const vertexShader = `
varying vec3 vWorldPosition;
varying vec2 vUv;

void main() {
    vUv = uv;
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vWorldPosition = worldPosition.xyz;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const fragmentShader = `
uniform float uTime;
uniform vec3 uColor1;
uniform vec3 uColor2;
uniform vec3 uCameraPos;
varying vec3 vWorldPosition;
varying vec2 vUv;

// 3D Noise for Volumetrics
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

float fbm(vec3 p) {
    float f = 0.0;
    f += 0.5000 * noise(p); p = p * 2.02;
    f += 0.2500 * noise(p); p = p * 2.03;
    f += 0.1250 * noise(p); p = p * 2.01;
    f += 0.0625 * noise(p);
    return f / 0.9375;
}

void main() {
    vec3 rayDir = normalize(vWorldPosition - uCameraPos);
    vec3 rayOrigin = uCameraPos;
    
    // Simple Raymarching for Volume
    float density = 0.0;
    vec3 color = vec3(0.0);
    
    // We only sample a specific depth range to simulate a cloud
    for(int i = 0; i < 16; i++) {
        float t = 100.0 + float(i) * 20.0;
        vec3 p = rayOrigin + rayDir * t;
        
        // World space noise
        float n = fbm(p * 0.005 + uTime * 0.05);
        float d = smoothstep(0.4, 0.8, n);
        
        // Color based on noise and depth
        vec3 c = mix(uColor1, uColor2, n);
        
        density += d * (1.0 - density) * 0.2;
        color += c * d * (1.0 - density);
        
        if (density > 0.95) break;
    }
    
    float mask = smoothstep(0.0, 0.5, vUv.x * (1.0 - vUv.x) * vUv.y * (1.0 - vUv.y) * 4.0);
    
    gl_FragColor = vec4(color, density * mask);
}
`;

export { vertexShader, fragmentShader };
