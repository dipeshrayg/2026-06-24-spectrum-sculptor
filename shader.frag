// -*- GLSL -*-

precision mediump float;

// Uniforms passed from JavaScript
uniform float u_time;
uniform vec2 u_resolution;
uniform vec2 u_mouse;
uniform float u_waveIntensity;
uniform float u_speed;
uniform vec3 u_primaryColor;

// Function to generate simple hash-based noise (pseudo-random values)
float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.78));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
}

// 2D noise function based on value noise
float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
               mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}

// Fractal Brownian Motion (FBM) for smooth noise accumulation
float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(cos(0.5), -sin(0.5), sin(0.5), cos(0.5));
    for (int i = 0; i < 5; i++) {
        v += a * noise(p);
        p = rot * p * 2.0;
        a *= 0.5;
    }
    return v;
}

// Domain warping for creating dynamic flow effects
vec2 domainWarp(vec2 p) {
    float time = u_time * u_speed;
    vec2 q = vec2(fbm(p + vec2(0.0, 0.0) + time * 0.15),
                  fbm(p + vec2(5.2, 1.3) + time * 0.15));
    vec2 r = vec2(fbm(p + 4.0 * q + vec2(1.7, 9.2)),
                  fbm(p + 4.0 * q + vec2(8.3, 2.8)));
    return p + r * u_waveIntensity;
}

// Raymarching function to evaluate spectral fluid-like visuals
vec3 render(vec2 uv) {
    uv = uv * 2.0 - 1.0; // Map UV to -1.0 to 1.0
    uv.x *= u_resolution.x / u_resolution.y; // Maintain aspect ratio

    vec2 warpedUV = domainWarp(uv * 2.0);
    float n = fbm(warpedUV * 2.5);

    // Map noise to colors using a spectral palette
    vec3 baseColor = sin(vec3(1.0, 2.0, 3.0) + n * 6.28318) * 0.5 + 0.5;
    vec3 finalColor = mix(baseColor, u_primaryColor, 0.5);

    return finalColor;
}

// Main shader entry point
void main() {
    vec2 uv = gl_FragCoord.xy / u_resolution.xy; // Normalize pixel coordinates
    vec3 color = render(uv); // Render the scene

    // Apply vignette effect
    float vignette = smoothstep(0.8, 0.4, length(uv - 0.5));
    color *= vignette;

    gl_FragColor = vec4(color, 1.0); // Output final color
