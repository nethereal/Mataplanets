const vertexShader = `
varying float vDistance;

void main() {
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    
    // Size attenuation based on distance
    gl_PointSize = 40.0 * (1.0 / -mvPosition.z);
    vDistance = -mvPosition.z;
}
`;

const fragmentShader = `
varying float vDistance;
uniform vec3 color;

void main() {
    // Distance from center of point
    float r = distance(gl_PointCoord, vec2(0.5, 0.5));
    if (r > 0.5) discard;
    
    // Soft circle
    float mask = 1.0 - smoothstep(0.0, 0.5, r);
    
    // Depth fade (Hadal Ridge atmospheric logic)
    float fade = smoothstep(60.0, 5.0, vDistance);
    
    gl_FragColor = vec4(color, mask * fade * 0.1);
}
`;

export { vertexShader, fragmentShader };
