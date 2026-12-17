"use client";
import { useEffect, useRef } from "react";
import { MOTION } from "@/lib";
import { isWide, scene } from "@/scene";

type Point = [number, number, number];
const rand = (a: number, b: number) => a + Math.random() * (b - a);
const pick = <T,>(list: T[]) => list[Math.floor(Math.random() * list.length)];

/** Every shape is a function that returns one random point on it. */
function galaxy(): Point {
  const r = 0.5 + Math.pow(Math.random(), 1.5) * 5;
  const arm = pick([0, 1, 2]) * ((Math.PI * 2) / 3);
  const a = arm + r * 0.95 + rand(-1, 1) * (0.28 + 0.6 / r);
  return [Math.cos(a) * r, rand(-1, 1) * 0.32 * Math.exp(-r * 0.35), Math.sin(a) * r];
}

function textShape(text: string, width: number, family: string): () => Point {
  const c = document.createElement("canvas");
  c.width = 900;
  c.height = 400;
  const g = c.getContext("2d", { willReadFrequently: true })!;
  g.font = `800 300px ${family}`;
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText(text, 450, 210);
  const data = g.getImageData(0, 0, 900, 400).data;
  const hits: [number, number][] = [];
  let left = 900, right = 0;
  for (let y = 0; y < 400; y += 2)
    for (let x = 0; x < 900; x += 2)
      if (data[(y * 900 + x) * 4 + 3] > 128) {
        hits.push([x, y]);
        left = Math.min(left, x);
        right = Math.max(right, x);
      }
  const s = width / (right - left || 1);
  return () => {
    const [x, y] = pick(hits);
    return [(x + rand(-1, 1) - 450) * s, -(y + rand(-1, 1) - 200) * s, rand(-0.22, 0.22)];
  };
}

/** x, y, width, height, depth, filled, share of the particles */
const SCREEN = [
  [-3, -1.9, 6, 3.8, 0, 0, 5], [-3, 1.45, 6, 0.02, 0, 1, 1],
  [-2.65, 0.75, 2.5, 0.32, 0.5, 1, 2.4], [-2.65, 0.28, 1.9, 0.32, 0.5, 1, 1.8],
  [-2.65, -0.1, 2.2, 0.07, 0.5, 1, 0.6], [-2.65, -0.3, 1.7, 0.07, 0.5, 1, 0.5],
  [0.35, -0.35, 2.3, 1.45, 0.9, 1, 5],
  [-2.65, -1.6, 1.65, 0.85, 0.35, 0, 1.6], [-0.83, -1.6, 1.65, 0.85, 0.35, 0, 1.6],
  [1, -1.6, 1.65, 0.85, 0.35, 0, 1.6],
];
function screen(): Point {
  let n = Math.random() * SCREEN.reduce((t, b) => t + b[6], 0);
  const [x, y, w, h, z, filled] = SCREEN.find((b) => (n -= b[6]) < 0) ?? SCREEN[0];
  if (filled) return [x + Math.random() * w, y + Math.random() * h, z + rand(-0.03, 0.03)];
  const d = Math.random() * 2 * (w + h);
  const [px, py] =
    d < w ? [d, 0] : d < w + h ? [w, d - w] : d < 2 * w + h ? [d - w - h, h] : [0, d - 2 * w - h];
  return [x + px, y + py, z + rand(-0.03, 0.03)];
}

function database(): Point {
  const level = pick([-1.45, 0, 1.45]);
  const a = Math.random() * Math.PI * 2;
  const kind = Math.random();
  const r = kind < 0.4 ? 1.75 * Math.sqrt(Math.random()) : 1.75;
  const y = kind < 0.4 ? 0.48 : kind < 0.7 ? pick([-0.48, 0.48]) : rand(-0.48, 0.48);
  return [Math.cos(a) * r, level + y, Math.sin(a) * r];
}

const onSphere = (lat: number, lon: number, r: number): Point => [
  Math.cos(lat) * Math.cos(lon) * r,
  Math.sin(lat) * r,
  -Math.cos(lat) * Math.sin(lon) * r,
];
const RAD = Math.PI / 180;
const KARACHI = onSphere(24.86 * RAD, 67 * RAD, 1);
const CITIES = [[51.5, -0.1], [40.7, -74], [1.35, 103.8], [-33.9, 151.2], [25.2, 55.3], [-1.3, 36.8], [35.7, 139.7]]
  .map(([lat, lon]) => onSphere(lat * RAD, lon * RAD, 1));
/** A wire globe, with lines that leave Karachi for other cities. */
function globe(): Point {
  const R = 2.4;
  const kind = Math.random();
  if (kind < 0.3) return onSphere(pick([-60, -40, -20, 0, 20, 40, 60]) * RAD, rand(0, 6.283), R);
  if (kind < 0.62) return onSphere(Math.asin(rand(-1, 1)), pick([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]) * 30 * RAD, R);
  if (kind < 0.75) return onSphere(Math.asin(rand(-1, 1)), rand(0, 6.283), R);
  const to = pick(CITIES);
  const t = Math.random();
  const v = KARACHI.map((k, i) => k + (to[i] - k) * t);
  const s = (R * (1 + 0.32 * Math.sin(t * Math.PI))) / Math.hypot(...v);
  return [v[0] * s, v[1] * s, v[2] * s];
}

const VERTEX = /* glsl */ `
  attribute vec3 s1, s2, s3, s4, s5;
  attribute vec4 seed;
  uniform float p, time, size;
  uniform vec2 pointer;
  varying vec3 tint;
  varying float glow;

  vec3 spin(vec3 v, float a) {
    float c = cos(a), s = sin(a);
    return vec3(c * v.x + s * v.z, v.y, c * v.z - s * v.x);
  }
  vec3 tilt(vec3 v, float a) {
    float c = cos(a), s = sin(a);
    return vec3(v.x, c * v.y - s * v.z, s * v.y + c * v.z);
  }
  // Each particle leaves at its own moment, so a shape streams into the next one.
  float step_(float i) { return smoothstep(0.0, 1.0, clamp((p - i - seed.x * 0.4) / 0.6, 0.0, 1.0)); }

  void main() {
    float w[5];
    w[0] = step_(0.0); w[1] = step_(1.0); w[2] = step_(2.0); w[3] = step_(3.0); w[4] = step_(4.0);
    float sway = sin(time * 0.5) * 0.28;

    vec3 v = tilt(spin(position, time * 0.07), 0.62);
    v = mix(v, spin(s1, sway), w[0]);
    v = mix(v, tilt(spin(s2, -0.42 + sway * 0.5), 0.12), w[1]);
    v = mix(v, tilt(spin(s3, time * 0.3), 0.42), w[2]);
    v = mix(v, tilt(spin(s4, 3.54 + sway * 1.6), 0.3), w[3]);
    v = mix(v, spin(s5, sway * 0.5), w[4]);

    float travel = 0.0;
    for (int i = 0; i < 5; i++) travel += w[i] * (1.0 - w[i]) * 4.0;
    v += travel * 1.1 * vec3(
      sin(seed.y * 40.0 + time + v.y), cos(seed.z * 40.0 + time + v.x), sin(seed.w * 40.0 + v.x));
    v += 0.025 * sin(time * 1.4 + seed.yzw * 50.0);

    vec2 away = v.xy - pointer;
    v.xy += normalize(away + 0.0001) * exp(-dot(away, away) * 7.0) * 0.28;

    vec4 view = modelViewMatrix * vec4(v, 1.0);
    gl_Position = projectionMatrix * view;
    gl_PointSize = size * (0.55 + seed.y * seed.y * 1.9) / -view.z;

    vec3 ember = mix(vec3(1.0, 0.27, 0.1), vec3(1.0, 0.72, 0.45), seed.z);
    tint = mix(ember, vec3(0.45, 0.72, 1.0), step(0.86, seed.w));
    glow = (0.5 + 0.5 * seed.y) * smoothstep(17.0, 6.0, -view.z);
  }
`;

const FRAGMENT = /* glsl */ `
  varying vec3 tint;
  varying float glow;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.0, d);
    gl_FragColor = vec4(tint, a * a * glow);
  }
`;

export default function Particles() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const still = !matchMedia(MOTION).matches;
    let stop = () => {};
    let cancelled = false;

    (async () => {
      const [THREE] = await Promise.all([import("three"), document.fonts.ready]);
      if (cancelled) return;

      let renderer;
      try {
        renderer = new THREE.WebGLRenderer({ canvas, alpha: true, powerPreference: "high-performance" });
      } catch {
        return; // No WebGL: the page still reads well on its plain background.
      }

      const family = getComputedStyle(document.querySelector("h1")!).fontFamily;
      const count = isWide() ? 26000 : 12000;
      const shapes = [
        galaxy, textShape("</>", 5, family), screen, database, globe, textShape("Hello", 6.2, family),
      ];
      const geometry = new THREE.BufferGeometry();
      shapes.forEach((shape, i) => {
        const a = new Float32Array(count * 3);
        for (let n = 0; n < count; n++) a.set(shape(), n * 3);
        geometry.setAttribute(i ? `s${i}` : "position", new THREE.BufferAttribute(a, 3));
      });
      geometry.setAttribute(
        "seed",
        new THREE.BufferAttribute(Float32Array.from({ length: count * 4 }, Math.random), 4),
      );

      const uniforms = {
        p: { value: 0 },
        time: { value: 0 },
        size: { value: 1 },
        pointer: { value: new THREE.Vector2(99, 99) },
      };
      const material = new THREE.ShaderMaterial({
        uniforms,
        vertexShader: VERTEX,
        fragmentShader: FRAGMENT,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      const points = new THREE.Points(geometry, material);
      points.frustumCulled = false;
      const world = new THREE.Scene().add(points);
      const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 60);
      camera.position.z = 9;

      const viewH = 2 * 9 * Math.tan((22.5 * Math.PI) / 180);
      let viewW = viewH;
      const mouse = { x: 0, y: 0, active: false };

      const resize = () => {
        const { clientWidth: w, clientHeight: h } = canvas;
        const dpr = Math.min(devicePixelRatio, 1.75);
        renderer.setPixelRatio(dpr);
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        viewW = viewH * camera.aspect;
        uniforms.size.value = h * dpr * 0.034;
        points.scale.setScalar(Math.min(1, viewW / 6.6));
        if (still) draw(8000);
      };

      const draw = (ms: number) => {
        uniforms.time.value = ms / 1000;
        uniforms.p.value = scene.p;
        const s = points.scale.x;
        points.position.set(
          (isWide() ? scene.x : 0) * viewW,
          (scene.y + scene.lift) * viewH,
          0,
        );
        camera.position.x += (mouse.x * 0.5 - camera.position.x) * 0.05;
        camera.position.y += (mouse.y * 0.35 - camera.position.y) * 0.05;
        camera.lookAt(0, 0, 0);
        if (mouse.active)
          uniforms.pointer.value.set(
            ((mouse.x * viewW) / 2 - points.position.x) / s,
            ((mouse.y * viewH) / 2 - points.position.y) / s,
          );
        renderer.render(world, camera);
      };

      const move = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        mouse.x = (e.clientX / innerWidth) * 2 - 1;
        mouse.y = 1 - (e.clientY / innerHeight) * 2;
        mouse.active = true;
      };

      resize();
      canvas.dataset.ready = "";
      const observer = new ResizeObserver(resize);
      observer.observe(canvas);
      if (!still) {
        addEventListener("pointermove", move);
        // Nothing is drawn while opaque sections cover the canvas.
        renderer.setAnimationLoop((ms) => scene.visible && draw(ms));
      }

      stop = () => {
        renderer.setAnimationLoop(null);
        removeEventListener("pointermove", move);
        observer.disconnect();
        geometry.dispose();
        material.dispose();
        renderer.dispose();
      };
    })();

    return () => {
      cancelled = true;
      stop();
    };
  }, []);

  return <canvas ref={ref} className="particles" aria-hidden="true" />;
}
