"use client";

import { useEffect } from "react";

/*
 * 背景の模様（Decos.tsx）を動かす。
 * - スクロール：帯の真ん中と画面の真ん中の差に比例して上下に動き、回る（大きい模様はゆっくり、小さい模様は速く）
 * - 帯が見えたら、模様がポンポンと順に現れる
 * - ヘッダー下の模様は、マウスの動きにも少しついてくる
 * 動きを減らす設定の端末では、何もしない（模様はそのまま表示される）
 */
export default function Parallax() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const page = document.querySelector<HTMLElement>(".rn-root");
    page?.classList.add("rn-anim");

    const groups = Array.from(document.querySelectorAll<HTMLElement>("[data-px-root]")).map((root) => ({
      root,
      items: Array.from(root.querySelectorAll<HTMLElement>("[data-px]")).map((el) => ({
        el,
        y: Number(el.dataset.px ?? 0),
        r: Number(el.dataset.pxr ?? 0),
      })),
    }));
    const mouseItems = Array.from(document.querySelectorAll<HTMLElement>("[data-depth]")).map((el) => ({ el, d: Number(el.dataset.depth) }));

    let k = window.innerWidth < 768 ? 0.55 : 1;
    let mx = 0;
    let my = 0;
    let tmx = 0;
    let tmy = 0;
    let raf = 0;

    const frame = () => {
      raf = 0;
      const vh = window.innerHeight;
      for (const g of groups) {
        const rc = g.root.getBoundingClientRect();
        if (rc.bottom < -300 || rc.top > vh + 300) continue;
        const delta = rc.top + rc.height / 2 - vh / 2;
        for (const it of g.items) {
          it.el.style.setProperty("--ty", `${(-delta * it.y * k).toFixed(1)}px`);
          if (it.r) it.el.style.setProperty("--tr", `${(delta * it.r).toFixed(2)}deg`);
        }
      }
      if (mouseItems.length) {
        mx += (tmx - mx) * 0.08;
        my += (tmy - my) * 0.08;
        for (const it of mouseItems) {
          it.el.style.setProperty("--mx", `${(mx * it.d * 22).toFixed(1)}px`);
          it.el.style.setProperty("--my", `${(my * it.d * 16).toFixed(1)}px`);
        }
        if (Math.abs(tmx - mx) > 0.002 || Math.abs(tmy - my) > 0.002) request();
      }
    };
    const request = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };
    const onResize = () => {
      k = window.innerWidth < 768 ? 0.55 : 1;
      request();
    };
    const onMouse = (e: MouseEvent) => {
      tmx = (e.clientX / window.innerWidth) * 2 - 1;
      tmy = (e.clientY / window.innerHeight) * 2 - 1;
      request();
    };

    // 帯が見えたら模様を出す
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.12 },
    );
    groups.forEach((g) => io.observe(g.root));

    frame();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", onResize);
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (fine && mouseItems.length) window.addEventListener("mousemove", onMouse, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMouse);
      if (raf) cancelAnimationFrame(raf);
      page?.classList.remove("rn-anim");
    };
  }, []);

  return null;
}
