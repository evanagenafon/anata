"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "./gl";

type Petal = {
  x: number;
  y: number;
  size: number;
  fall: number; // 落ちる速さ
  sway: number; // 横ゆれの位相
  swaySpeed: number;
  spin: number; // 平面での回転
  spinSpeed: number;
  flip: number; // ひらひら裏返る位相
  flipSpeed: number;
  vx: number; // ポインターに押された分の速さ
  vy: number;
  color: string;
};

const COLORS = ["#f7c3d1", "#f3a3ba", "#fbdbe4", "#f9cdd8"];

/*
 * ひらひら落ちる桜の花びら。親要素いっぱいに重ねる（操作のじゃまはしない）。
 * もとの模様（Decos）は「その場に置いてある花びら」なので、こちらは「舞っている花びら」を足す役。
 * 風は時間でゆっくり向きが変わり、ポインターを近づけると花びらがよける。
 * 動きを減らす設定の端末では、何も描かない。
 */
export default function SakuraFall() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || prefersReducedMotion()) return;

    const petals: Petal[] = [];
    const pointer = { x: -9999, y: -9999 };
    let width = 0;
    let height = 0;
    let raf = 0;
    let visible = false;
    let last = 0;

    const spawn = (anywhere: boolean): Petal => ({
      x: Math.random() * width,
      y: anywhere ? Math.random() * height : -20,
      size: 7 + Math.random() * 9,
      fall: 0.35 + Math.random() * 0.55,
      sway: Math.random() * Math.PI * 2,
      swaySpeed: 0.6 + Math.random() * 0.9,
      spin: Math.random() * Math.PI * 2,
      spinSpeed: (Math.random() - 0.5) * 1.6,
      flip: Math.random() * Math.PI * 2,
      flipSpeed: 1.2 + Math.random() * 2,
      vx: 0,
      vy: 0,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
    });

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // 画面の広さに合わせた枚数。多すぎると見出しのじゃまになる
      const count = Math.round(Math.min(34, Math.max(12, width / 42)));
      petals.length = Math.min(petals.length, count);
      while (petals.length < count) petals.push(spawn(true));
    };

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000) * 60; // 60fps を 1 とした進み具合
      last = now;
      const t = now / 1000;
      const wind = Math.sin(t * 0.23) * 0.5 + Math.sin(t * 0.61) * 0.2;

      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < petals.length; i++) {
        const p = petals[i];
        p.sway += p.swaySpeed * 0.016 * dt;
        p.spin += p.spinSpeed * 0.016 * dt;
        p.flip += p.flipSpeed * 0.016 * dt;

        const dx = p.x - pointer.x;
        const dy = p.y - pointer.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < 110 * 110 && d2 > 1) {
          const d = Math.sqrt(d2);
          const push = (1 - d / 110) * 0.6;
          p.vx += (dx / d) * push * dt;
          p.vy += (dy / d) * push * dt;
        }
        p.vx *= 0.94;
        p.vy *= 0.94;
        p.x += (wind + Math.sin(p.sway) * 0.7 + p.vx) * dt;
        p.y += (p.fall + Math.cos(p.sway * 0.7) * 0.15 + p.vy) * dt;

        if (p.y > height + 24 || p.x < -40 || p.x > width + 40) {
          petals[i] = spawn(false);
          continue;
        }

        // 花びら 1 枚。横幅を cos で伸び縮みさせて、裏返りながら落ちるように見せる
        const s = p.size;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.spin);
        ctx.scale(Math.cos(p.flip) * 0.85 + 0.15, 1);
        ctx.globalAlpha = 0.86;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.moveTo(0, -s * 0.55);
        ctx.bezierCurveTo(s * 0.62, -s * 0.34, s * 0.5, s * 0.36, 0, s * 0.55);
        ctx.bezierCurveTo(-s * 0.5, s * 0.36, -s * 0.62, -s * 0.34, 0, -s * 0.55);
        ctx.fill();
        ctx.restore();
      }
    };

    const loop = (now: number) => {
      frame(now);
      raf = visible ? requestAnimationFrame(loop) : 0;
    };

    // キャンバス自体は操作を受けないので、ポインターの位置は画面全体から拾う
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !raf) {
        last = performance.now();
        raf = requestAnimationFrame(loop);
      }
    });
    io.observe(canvas);
    window.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <canvas ref={ref} className="rp-sakura" aria-hidden />;
}
