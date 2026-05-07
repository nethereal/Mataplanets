// src/glsl/marine-snow/marine-snow.vert
varying vec2 vUv;
varying float vDistance;

void main() {
    vUv = uv;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    
    // Size attenuation
    gl_PointSize = 20.0 * (1.0 / -mvPosition.z);
    vDistance = -mvPosition.z;
}

// ---

// src/glsl/marine-snow/marine-snow.frag
varying vec2 vUv;
varying float vDistance;

uniform sampler2D pointTexture;
uniform vec3 color;

void main() {
    // Round particles
    if (length(gl_PointCoord - vec2(0.5, 0.5)) > 0.5) discard;
    
    // Depth fade
    float alpha = smoothstep(50.0, 10.0, vDistance);
    
    gl_FragColor = vec4(color, alpha * 0.5);
}
