import React, { useEffect, useRef, useState } from 'react';

// DuoGym's 16 themes, as the app computes them (Shared/Drawing/Skin.swift).
const THEMES = [
  { name: 'Day', bg: '#ffffff', low: '#8a8a93', high: '#e4e4e8', main: '#1f4bff', help: '#7fdceb' },
  { name: 'Heat', bg: '#08051a', low: '#262147', high: '#eeecf9', main: '#ff4a20', help: '#e2188c' },
  { name: 'Aurora', bg: '#03111c', low: '#0a353c', high: '#e0f3f2', main: '#46e86e', help: '#10bea0' },
  { name: 'Lava', bg: '#150406', low: '#48140f', high: '#fce5e1', main: '#ff5c0a', help: '#e81c18' },
  { name: 'Mist', bg: '#dde0e5', low: '#828a98', high: '#f4f5f8', main: '#2c62d0', help: '#7c9fdc' },
  { name: 'Galaxy', bg: '#05030f', low: '#1e1c49', high: '#ebeaff', main: '#ff50c8', help: '#b43cfa' },
  { name: 'Gold', bg: '#0c0803', low: '#3b2b0f', high: '#f8f1e3', main: '#f6a218', help: '#cc700e' },
  { name: 'Neon', bg: '#000000', low: '#222421', high: '#eff0ee', main: '#ff603c', help: '#ff1e6e' },
  { name: 'Couture', bg: '#57002f', low: '#2e0019', high: '#ffa6cf', main: '#ffc93c', help: '#ff7db6' },
  { name: 'Ice', bg: '#020a1e', low: '#102954', high: '#e4efff', main: '#3cdcfa', help: '#00a0ff' },
  { name: 'White', bg: '#ffffff', low: '#8a8a93', high: '#e4e4e8', main: '#121214', help: '#77777f' },
  { name: 'Graphite', bg: '#1b1c1f', low: '#1a1b1e', high: '#c6c8ce', main: '#ff6a33', help: '#b9623f' },
  { name: 'Carbon', bg: '#0b0c0e', low: '#0b0c0e', high: '#a9afba', main: '#e60a24', help: '#ae2c40' },
  { name: 'Dahlia', bg: '#2a0620', low: '#1e0416', high: '#f0a8cc', main: '#ff5a4f', help: '#e0408a' },
  { name: 'Leopard', bg: '#140a0e', low: '#100709', high: '#d9a9ba', main: '#ff2e80', help: '#a84b70' },
  { name: 'Black', bg: '#000000', low: '#0c0c0d', high: '#7c7c82', main: '#ffffff', help: '#b4b4ba' },
];
const INKS = ['bg', 'low', 'high', 'main', 'help'] as const;
const CYCLE_MS = 2400;

const VERTEX = 'attribute vec2 p; varying vec2 uv; void main() { uv = vec2(p.x, -p.y) * 0.5 + 0.5; gl_Position = vec4(p, 0.0, 1.0); }';

// The app's Move.metal in GLSL. The clip arrives as three gray planes stacked top to bottom (light, first color,
// second color), because a browser would clip the colors when it turns the video into RGB.
const FRAGMENT = `
precision highp float;
varying vec2 uv;
uniform sampler2D clip;
uniform vec3 bg, low, high, main_, help;
uniform float shade, split, aspect;
float plane(vec2 p, float i) { return texture2D(clip, vec2(p.x, (clamp(p.y, 0.001, 0.999) + i) / 3.0)).r; }
vec3 worked(vec3 ink, float a, float s) { return ink * (0.42 * a + 0.66 * s) + 0.09 * s * s; }
void main() {
  vec2 p = vec2((uv.x - 0.5) * aspect + 0.5, uv.y);
  float inside = step(0.0, p.x) * step(p.x, 1.0);
  float y = plane(p, 0.0) * inside;
  vec2 raw = vec2(plane(p, 1.0), plane(p, 2.0)) - 128.0 / 255.0;
  raw *= inside;
  if (uv.x < split) {
    gl_FragColor = vec4(clamp(vec3(y + 1.402 * raw.y, y - 0.344 * raw.x - 0.714 * raw.y, y + 1.772 * raw.x), 0.0, 1.0), 1.0);
    return;
  }
  vec2 edge = smoothstep(vec2(0.0), vec2(0.05), min(p, 1.0 - p));
  float rim = edge.x * edge.y;
  vec2 c = raw * 2.008;
  float a = clamp((y - 0.012) / 0.128, 0.0, 1.0);
  float s = clamp(max(0.0, y - 0.14 * a) / 0.86 * 1.24 - 0.05 * a, 0.0, 1.0);
  float m = clamp(c.x, 0.0, 1.0) * a, h = clamp(c.y, 0.0, 1.0) * a, shadow = clamp(-c.x, 0.0, 1.0) * (1.0 - a) * shade;
  vec3 color = (low * a + (high - low) * s) * (1.0 - min(1.0, m + h)) + worked(main_, a, s) * m + worked(help, a, s) * h;
  gl_FragColor = vec4(clamp(color, 0.0, 1.0) * rim + bg * (1.0 - (a + shadow) * rim), 1.0);
}`;

const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
const inksOf = (i: number) => [...INKS.flatMap((ink) => rgb(THEMES[i][ink])), rgb(THEMES[i].bg)[0] > 0.7 ? 0.22 : 0.55];

/** The same clip repainted live in every DuoGym theme, with a divider that uncovers what the video really stores. */
export const ClipLab: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [theme, setTheme] = useState(0);
  const [split, setSplit] = useState(38);
  const [picked, setPicked] = useState(false);
  const [ready, setReady] = useState(false);
  const target = useRef(inksOf(0));
  const splitRef = useRef(split);
  const redraw = useRef<() => void>(() => {});

  useEffect(() => {
    target.current = inksOf(theme);
    splitRef.current = split;
    redraw.current();
  }, [theme, split]);

  useEffect(() => {
    if (picked || !ready || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => {
      if (!videoRef.current?.paused) setTheme((i) => (i + 1) % THEMES.length);
    }, CYCLE_MS);
    return () => window.clearInterval(timer);
  }, [picked, ready]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const video = videoRef.current;
    const gl = canvas?.getContext('webgl');
    if (!canvas || !video || !gl) return; // Without WebGL the poster stays.

    const program = gl.createProgram()!;
    for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.bindAttribLocation(program, 0, 'p');
    gl.vertexAttribPointer(gl.getAttribLocation(program, 'p'), 2, gl.FLOAT, false, 0, 0);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    for (const [key, value] of [
      [gl.TEXTURE_MIN_FILTER, gl.LINEAR],
      [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
      [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
      [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
    ]) {
      gl.texParameteri(gl.TEXTURE_2D, key, value);
    }
    const at = (name: string) => gl.getUniformLocation(program, name);
    const places = ['bg', 'low', 'high', 'main_', 'help'].map(at);
    const [shadeAt, splitAt, aspectAt] = ['shade', 'split', 'aspect'].map(at);

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const now = [...target.current];
    let frame = 0;
    const draw = (snap: boolean) => {
      if (video.readyState < 2) return;
      const width = Math.round(canvas.clientWidth * Math.min(window.devicePixelRatio, 2));
      const height = Math.round(canvas.clientHeight * Math.min(window.devicePixelRatio, 2));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
      }
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, video);
      target.current.forEach((value, i) => (now[i] += (value - now[i]) * (snap ? 1 : 0.12)));
      places.forEach((place, i) => gl.uniform3fv(place, now.slice(i * 3, i * 3 + 3)));
      gl.uniform1f(shadeAt, now[15]);
      gl.uniform1f(splitAt, splitRef.current / 100);
      gl.uniform1f(aspectAt, width / height);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      setReady(true);
    };
    const loop = () => {
      draw(false);
      frame = requestAnimationFrame(loop);
    };
    redraw.current = () => {
      if (!frame) draw(true);
    };
    if (still) video.addEventListener('seeked', redraw.current);

    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      frame = 0;
      if (!entry.isIntersecting) return video.pause();
      video.preload = 'auto';
      if (still) {
        video.currentTime = 1;
        return;
      }
      video.play().catch(() => {});
      frame = requestAnimationFrame(loop);
    });
    observer.observe(canvas);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    };
  }, []);

  return (
    <figure className="m-0">
      <div className="clip-lab" style={{ '--split': `${split}%` } as React.CSSProperties}>
        <img src="/duogym-clip-painted.webp" alt="" className="absolute inset-0 w-full h-full object-contain bg-white" loading="lazy" />
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" style={{ opacity: ready ? 1 : 0 }} role="img" aria-label="Barbell squat in 3D, painted live in the chosen theme" />
        <video ref={videoRef} src="/duogym-squat-planes.mp4" className="hidden" muted loop playsInline preload="none" />
        {ready && (
          <>
            <span className="clip-lab-line" aria-hidden />
            <span className="clip-lab-tag left-3" aria-hidden><span className="max-sm:hidden">What the video stores</span><span className="sm:hidden">Video</span></span>
            <span className="clip-lab-tag right-3" aria-hidden><span className="max-sm:hidden">What the shader paints</span><span className="sm:hidden">Shader</span></span>
            <input
              type="range"
              min={0}
              max={100}
              value={split}
              onChange={(event) => setSplit(Number(event.target.value))}
              className="clip-lab-range"
              aria-label="Uncover the raw video"
            />
          </>
        )}
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        {THEMES.map((item, i) => (
          <button
            key={item.name}
            type="button"
            className="clip-lab-swatch"
            style={{ background: `linear-gradient(135deg, ${item.bg} 50%, ${item.main} 50%)` }}
            aria-label={`${item.name} theme`}
            aria-pressed={i === theme}
            onClick={() => {
              setPicked(true);
              setTheme(i);
            }}
          />
        ))}
      </div>
      <figcaption className="mt-3 text-xs text-zinc-400">
        {THEMES[theme].name} theme. Same math as the app&apos;s Metal shader, running here in WebGL. Drag the line to
        uncover the raw clip.
      </figcaption>
    </figure>
  );
};
