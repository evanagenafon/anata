"use client";

import Image from "next/image";
import { useRef } from "react";

const ZOOM = 2.1;
const SIZE = { w: 700, h: 447 }; // 品目写真の元の大きさ（5 枚とも同じ）

/*
 * 買取品目の写真。マウスを乗せると、鑑定士のルーペが出てその場所を拡大する。
 * 写真は枠に合わせて切り取られて（object-cover）表示されているので、
 * 「いま枠の中のどこが、元の写真のどこにあたるか」を計算して、同じ場所をルーペに映す。
 * ルーペの中心は枠からはみ出さない位置に止め、角が欠けて見えないようにしている。
 * タッチ操作では出さない（指で隠れてしまうため）。
 */
export default function ItemPhoto({ src, alt }: { src: string; alt: string }) {
  const lensRef = useRef<HTMLSpanElement>(null);

  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    const lens = lensRef.current;
    if (!lens || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // object-cover での写真の表示サイズと、はみ出して切られている量
    const scale = Math.max(rect.width / SIZE.w, rect.height / SIZE.h);
    const shownW = SIZE.w * scale;
    const shownH = SIZE.h * scale;
    const cutX = (rect.width - shownW) / 2;
    const cutY = (rect.height - shownH) / 2;

    const r = lens.offsetWidth / 2;
    const cx = Math.min(rect.width - r, Math.max(r, x));
    const cy = Math.min(rect.height - r, Math.max(r, y));
    lens.style.transform = `translate(${cx - r}px, ${cy - r}px)`;
    lens.style.backgroundSize = `${shownW * ZOOM}px ${shownH * ZOOM}px`;
    lens.style.backgroundPosition = `${r - (x - cutX) * ZOOM}px ${r - (y - cutY) * ZOOM}px`;
    lens.dataset.on = "true";
  };

  const leave = () => {
    if (lensRef.current) delete lensRef.current.dataset.on;
  };

  return (
    <div className="rn-item-photo rp-photo" onPointerMove={move} onPointerLeave={leave}>
      <Image src={src} alt={alt} fill sizes="(max-width: 767px) 50vw, (max-width: 1023px) 33vw, 220px" className="object-cover" />
      <span ref={lensRef} className="rp-lens" style={{ backgroundImage: `url(${src})` }} aria-hidden />
    </div>
  );
}
