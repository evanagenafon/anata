"use client";

import { useEffect } from "react";
import { prefersReducedMotion } from "./gl";

/*
 * トップページに動きを足す係（見た目は renewal.css、動きのスタイルは plus.css）。
 * - data-rp の付いた要素が画面に入ったら .rp-in を付ける（何がどう動くかは plus.css）
 * - STEP のアイコンを「一筆ずつ描ける線」にし、口コミのマーカーに引く順番を振る
 * - CONCEPT のバッグを、ポインターに合わせて少しだけ動かす
 * - STEP の白い丸を、マウスを横に動かした勢いでコインのように回す
 * 動きを減らす設定の端末では何もしない（すべて最初から表示されたまま）。
 */
export default function Enhance() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".rp-root");
    if (!root || prefersReducedMotion()) return;

    // 線を長さ 1 に正規化しておくと、CSS だけで「0 から 1 まで伸ばす」が書ける。
    // --o は描きはじめる順番（0〜1）
    const strokes = (selector: string) => {
      root.querySelectorAll<SVGElement>(selector).forEach((svg) => {
        const shapes = Array.from(svg.querySelectorAll<SVGGeometryElement>("path, circle, rect, ellipse"));
        shapes.forEach((shape, i) => {
          shape.setAttribute("pathLength", "1");
          shape.style.setProperty("--o", (i / Math.max(1, shapes.length)).toFixed(3));
          shape.classList.add("rp-draw");
        });
      });
    };
    strokes(".rn-step-svg");

    // 口コミのマーカーに、その口コミの中での順番を振る（左上から順に引かれるように）
    root.querySelectorAll(".rn-review").forEach((review) => {
      review.querySelectorAll<HTMLElement>("mark").forEach((mark, i) => mark.style.setProperty("--m", String(i)));
    });

    root.classList.add("rp-armed");

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("rp-in");
          (entry.target as HTMLElement).dataset.rpAt = String(performance.now()); // 現れはじめた時刻
          io.unobserve(entry.target);
        }
      },
      { threshold: 0.3 },
    );
    const targets = Array.from(root.querySelectorAll<HTMLElement>("[data-rp]"));
    targets.forEach((el) => io.observe(el));

    // CONCEPT：バッグが手前ほど大きく動く
    const visual = root.querySelector<HTMLElement>(".rn-concept-visual");
    const fine = window.matchMedia("(pointer: fine)").matches;
    const onMove = (e: PointerEvent) => {
      if (!visual) return;
      const rect = visual.getBoundingClientRect();
      visual.style.setProperty("--px", (((e.clientX - rect.left) / rect.width) * 2 - 1).toFixed(3));
      visual.style.setProperty("--py", (((e.clientY - rect.top) / rect.height) * 2 - 1).toFixed(3));
    };
    const onLeave = () => {
      visual?.style.setProperty("--px", "0");
      visual?.style.setProperty("--py", "0");
    };
    if (visual && fine) {
      visual.addEventListener("pointermove", onMove);
      visual.addEventListener("pointerleave", onLeave);
    }

    // STEP：白い丸の上でマウスを横に動かした分だけ、丸に勢いがついてくるくる回る。
    // 右へ動かせば右回り、左なら左回り。速く払うほどよく回り、手を止めると表向きに戻って止まる。
    // 丸が現れきる前に回ると出現の動きとぶつかるので、現れてからしか受けつけない。
    const SHOWN_AFTER = 3000; // 現れはじめてから、3 枚目の演出が終わるまで（ミリ秒）
    const spinners = Array.from(root.querySelectorAll<HTMLElement>(".rn-step")).map((step) => ({
      step,
      circle: step.querySelector<HTMLElement>(".rn-step-circle"),
      angle: 0,
      speed: 0,
      lastX: null as number | null,
    }));
    let spinRaf = 0;

    const spin = () => {
      spinRaf = 0;
      let moving = false;
      for (const sp of spinners) {
        if (!sp.circle || (sp.speed === 0 && sp.angle % 360 === 0)) continue;
        sp.angle += sp.speed;
        sp.speed *= 0.93; // 空気抵抗（小さいほど早く止まる）
        if (Math.abs(sp.speed) < 2.2) {
          // 勢いがなくなったら、いちばん近い「表向き」へばねで引きもどす
          const rest = Math.round(sp.angle / 360) * 360;
          sp.speed = (sp.speed + (rest - sp.angle) * 0.03) * 0.86;
          if (Math.abs(rest - sp.angle) < 0.15 && Math.abs(sp.speed) < 0.15) {
            sp.angle = rest;
            sp.speed = 0;
          }
        }
        sp.circle.style.rotate = sp.angle % 360 === 0 && sp.speed === 0 ? "" : `y ${sp.angle.toFixed(2)}deg`;
        if (sp.speed !== 0) moving = true;
      }
      if (moving) spinRaf = requestAnimationFrame(spin);
    };

    const onStepMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const sp = spinners.find((item) => item.circle === e.currentTarget);
      const shownAt = Number(sp?.step.dataset.rpAt);
      if (!sp || !shownAt) return;
      const dx = sp.lastX === null ? 0 : e.clientX - sp.lastX;
      sp.lastX = e.clientX;
      if (performance.now() < shownAt + SHOWN_AFTER || dx === 0) return;
      sp.speed = Math.max(-16, Math.min(16, sp.speed + dx * 0.3));
      if (!spinRaf) spinRaf = requestAnimationFrame(spin);
    };
    const onStepLeave = (e: PointerEvent) => {
      const sp = spinners.find((item) => item.circle === e.currentTarget);
      if (sp) sp.lastX = null;
    };
    if (fine) {
      for (const sp of spinners) {
        // 反応するのは白い丸の上だけ（パネルのほかの場所では回らない）
        sp.circle?.addEventListener("pointermove", onStepMove);
        sp.circle?.addEventListener("pointerleave", onStepLeave);
      }
    }

    return () => {
      io.disconnect();
      cancelAnimationFrame(spinRaf);
      for (const sp of spinners) {
        sp.circle?.removeEventListener("pointermove", onStepMove);
        sp.circle?.removeEventListener("pointerleave", onStepLeave);
        if (sp.circle) sp.circle.style.rotate = "";
      }
      visual?.removeEventListener("pointermove", onMove);
      visual?.removeEventListener("pointerleave", onLeave);
      root.classList.remove("rp-armed");
      targets.forEach((el) => el.classList.remove("rp-in"));
    };
  }, []);

  return null;
}
