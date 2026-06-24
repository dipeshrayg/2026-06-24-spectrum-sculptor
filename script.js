document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('shader-canvas');
    const gl = canvas.getContext('webgl');

    if (!gl) {
        alert('WebGL not supported');
        return;
    }

    // Vertex shader code
    const vertexShaderSource = `
        attribute vec4 a_position;
        void main() {
            gl_Position = a_position;
        }
    `;

    // Fragment shader source (inline for simplicity)
    const fragmentShaderSource = `
        precision mediump float;

        uniform float u_time;
        uniform vec2 u_resolution;
        uniform float u_waveIntensity;
        uniform float u_speed;
        uniform vec3 u_primaryColor;

        float hash(vec2 p) {
            p = fract(p * vec2(123.34, 456.78));
            p += dot(p, p + 45.32);
            return fract(p.x * p.y);
        }

        float noise(vec2 p) {
            vec2 i = floor(p);
            vec2 f = fract(p);
            f = f * f * (3.0 - 2.0 * f);
            return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
                       mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
        }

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

        vec2 domainWarp(vec2 p) {
            float time = u_time * u_speed;
            vec2 q = vec2(fbm(p + time * 0.15), fbm(p + vec2(5.2, 1.3) + time * 0.15));
            vec2 r = vec2(fbm(p + 4.0 * q + vec2(1.7, 9.2)), fbm(p + 4.0 * q + vec2(8.3, 2.8)));
            return p + r * u_waveIntensity;
        }

        vec3 render(vec2 uv) {
            uv = uv * 2.0 - 1.0;
            uv.x *= u_resolution.x / u_resolution.y;

            vec2 warpedUV = domainWarp(uv * 2.0);
            float n = fbm(warpedUV * 2.5);

            vec3 baseColor = sin(vec3(1.0, 2.0, 3.0) + n * 6.28318) * 0.5 + 0.5;
            vec3 finalColor = mix(baseColor, u_primaryColor, 0.5);

            return finalColor;
        }

        void main() {
            vec2 uv = gl_FragCoord.xy / u_resolution.xy;
            vec3 color = render(uv);
            float vignette = smoothstep(0.8, 0.4, length(uv - 0.5));
            color *= vignette;
            gl_FragColor = vec4(color, 1.0);
        }
    `;

    function createShader(gl, type, source) {
        const shader = gl.createShader(type);
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
            console.error(gl.getShaderInfoLog(shader));
            gl.deleteShader(shader);
            return null;
        }
        return shader;
    }

    const vertexShader = createShader(gl, gl.VERTEX_SHADER, vertexShaderSource);
    const fragmentShader = createShader(gl, gl.FRAGMENT_SHADER, fragmentShaderSource);
    const program = gl.createProgram();
    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        console.error(gl.getProgramInfoLog(program));
        return;
    }

    gl.useProgram(program);

    const positionBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
    gl.bufferData(
        gl.ARRAY_BUFFER,
        new Float32Array([
            -1, -1,
            1, -1,
            -1, 1,
            -1, 1,
            1, -1,
            1, 1,
        ]),
        gl.STATIC_DRAW
    );

    const positionAttributeLocation = gl.getAttribLocation(program, 'a_position');
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    gl.enableVertexAttribArray(positionAttributeLocation);
    gl.vertexAttribPointer(positionAttributeLocation, 2, gl.FLOAT, false, 0, 0);

    const uResolution = gl.getUniformLocation(program, 'u_resolution');
    const uTime = gl.getUniformLocation(program, 'u_time');
    const uWaveIntensity = gl.getUniformLocation(program, 'u_waveIntensity');
    const uSpeed = gl.getUniformLocation(program, 'u_speed');
    const uPrimaryColor = gl.getUniformLocation(program, 'u_primaryColor');

    const waveIntensityInput = document.getElementById('wave-intensity');
    const speedControlInput = document.getElementById('speed-control');
    const primaryColorInput = document.getElementById('primary-color');
    const resetButton = document.getElementById('reset-button');
    const waveIntensityValue = document.getElementById('wave-intensity-value');
    const speedControlValue = document.getElementById('speed-control-value');

    let startTime = performance.now();

    function updateUniforms() {
        gl.uniform1f(uWaveIntensity, parseFloat(waveIntensityInput.value));
        waveIntensityValue.textContent = waveIntensityInput.value;

        gl.uniform1f(uSpeed, parseFloat(speedControlInput.value));
        speedControlValue.textContent = speedControlInput.value;

        const colorValue = primaryColorInput.value;
        const r = parseInt(colorValue.substr(1, 2), 16) / 255;
        const g = parseInt(colorValue.substr(3, 2), 16) / 255;
        const b = parseInt(colorValue.substr(5, 2), 16) / 255;
        gl.uniform3f(uPrimaryColor, r, g, b);
    }

    function resetControls() {
        waveIntensityInput.value = 0.5;
        speedControlInput.value = 1.0;
        primaryColorInput.value = '#00ffff';
        waveIntensityValue.textContent = '0.5';
        speedControlValue.textContent = '1.0';
        updateUniforms();
    }

    waveIntensityInput.addEventListener('input', updateUniforms);
    speedControlInput.addEventListener('input', updateUniforms);
    primaryColorInput.addEventListener('input', updateUniforms);
    resetButton.addEventListener('click', resetControls);

    function render() {
        gl.viewport(0, 0, gl.canvas.width, gl.canvas.height);
        gl.clear(gl.COLOR_BUFFER_BIT);

        const currentTime = (performance.now() - startTime) * 0.001;
        gl.uniform1f(uTime, currentTime);
        gl.uniform2f(uResolution, gl.canvas.width, gl.canvas.height);

        gl.drawArrays(gl.TRIANGLES, 0, 6);
        requestAnimationFrame(render);
    }

    updateUniforms();
    render();
});