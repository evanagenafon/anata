"use client";

import { useEffect, useRef } from "react";
import { bindFullscreenTriangle, buildProgram, prefersReducedMotion } from "./gl";

const VS = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }`;

// フッターの赤を、ゆっくり波打つ絹に見せる。色は /renewal の赤（#c8102e）のまわりだけを使い、
// 遠目には元の「赤いフッター」のままに見える強さにおさえている。
const FS = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uMouse;

float hash(vec2 p){
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
float fbm(vec2 p){
  float a = 0.5, s = 0.0;
  for (int i = 0; i < 4; i++) {
    s += a * noise(p);
    p = mat2(1.6, 1.2, -1.2, 1.6) * p;
    a *= 0.5;
  }
  return s;
}

// 布の高さ。w はゆらぎ、m はポインターの位置（そこだけ少し持ち上がる）
float height(vec2 p, vec2 w, float t, vec2 m){
  float h = 0.50 * sin( p.x * 2.6 + p.y * 1.7 + t * 1.1 + w.x * 3.0);
  h      += 0.30 * sin(-p.x * 1.9 + p.y * 3.6 - t * 0.9 + w.y * 2.4);
  h      += 0.13 * sin((p.x * 1.2 + p.y) * 6.5 + t * 0.7 + w.x * 4.0);
  vec2 d = p - m;
  h += 0.30 * exp(-dot(d, d) * 9.0);
  return h;
}

void main(){
  float s = min(uRes.x, uRes.y);
  vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / s * 1.15;
  vec2 m = (uMouse - 0.5 * uRes) / s * 1.15;
  float t = uTime * 0.22;

  vec2 w = vec2(fbm(p * 1.2 + t * 0.2), fbm(p * 1.2 + vec2(4.1, 7.3) - t * 0.17));
  float e = 0.004;
  float h0 = height(p, w, t, m);
  float hx = height(p + vec2(e, 0.0), w, t, m);
  float hy = height(p + vec2(0.0, e), w, t, m);
  vec3 n = normalize(vec3((h0 - hx) / e, (h0 - hy) / e, 4.6));

  vec3 light = normalize(vec3(-0.45, 0.55, 0.70));
  float diff = clamp(dot(n, light), 0.0, 1.0);
  float spec = pow(max(dot(n, normalize(light + vec3(0.0, 0.0, 1.0))), 0.0), 36.0);

  vec3 deep = vec3(0.62, 0.035, 0.125);
  vec3 red  = vec3(0.784, 0.063, 0.180);
  vec3 hot  = vec3(0.86, 0.15, 0.26);
  vec3 col = mix(deep, red, smoothstep(0.30, 0.88, diff));
  col = mix(col, hot, 0.55 * smoothstep(0.84, 1.0, diff));
  col += spec * vec3(1.0, 0.72, 0.68) * 0.10;

  col += (hash(gl_FragCoord.xy) - 0.5) * 0.018; // 織り目のざらつき
  gl_FragColor = vec4(col, 1.0);
}`;

/** 親要素いっぱいに広がる赤い絹。描けない環境では、親の背景色（元の赤）がそのまま見える。 */
export default function Silk() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { antialias: false, alpha: false });
    const program = gl && buildProgram(gl, VS, FS);
    if (!gl || !program) return; // 描けない環境では CSS のグラデーションが残る

    gl.useProgram(program);
    bindFullscreenTriangle(gl);
    const uRes = gl.getUniformLocation(program, "uRes");
    const uTime = gl.getUniformLocation(program, "uTime");
    const uMouse = gl.getUniformLocation(program, "uMouse");

    const still = prefersReducedMotion();
    const mouse = { x: 0, y: 0, tx: 0, ty: 0, touched: false };
    let width = 0;
    let height = 0;
    let scale = 1;
    let raf = 0;
    let visible = true;

    const draw = (now: number) => {
      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;
      gl.uniform2f(uRes, width, height);
      gl.uniform1f(uTime, 20 + now / 1000);
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const loop = (now: number) => {
      draw(now);
      raf = visible && !still ? requestAnimationFrame(loop) : 0;
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      scale = Math.min(window.devicePixelRatio || 1, 1.5);
      width = Math.max(1, Math.round(rect.width * scale));
      height = Math.max(1, Math.round(rect.height * scale));
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
      if (!mouse.touched) {
        mouse.tx = mouse.x = width * 0.5;
        mouse.ty = mouse.y = height * 0.5;
      }
      canvas.dataset.ready = "true";
      if (!raf) draw(performance.now());
    };

    const onPointer = (e: PointerEvent) => {
      if (still) return;
      const rect = canvas.getBoundingClientRect();
      mouse.touched = true;
      mouse.tx = (e.clientX - rect.left) * scale;
      mouse.ty = (rect.bottom - e.clientY) * scale;
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !raf && !still) raf = requestAnimationFrame(loop);
    });
    io.observe(canvas);
    window.addEventListener("pointermove", onPointer, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onPointer);
    };
  }, []);

  return <canvas ref={ref} className="rp-silk" aria-hidden="true" />;
}
