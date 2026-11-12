import Image from "next/image";
import type { CSSProperties } from "react";

/*
 * 帯の背景に散らす桜・霞雲・花びら。
 * 大きい模様はゆっくり、小さい模様は速く動かして奥行きを出す（動かすのは Parallax.tsx）。
 * 配置は seed から決まるので、読み込むたびに変わらない。
 *   data-px  ：スクロール 1px あたりの移動量
 *   data-pxr ：スクロール 1px あたりの回転（度）
 *   data-depth：マウスに合わせて動く量（ヘッダー下だけ）
 */

export type Tone = "red" | "pink" | "gray" | "white" | "blush";

// light：背景がピンクで模様が溶けこむ帯は、明るい色の SVG（*_light.svg）を使う
const COLORS: Record<Tone, { petal: string; dot: string; svg: number; light?: boolean }> = {
  red: { petal: "#f7c3d1", dot: "#ffffff", svg: 0.5 },
  pink: { petal: "#ffffff", dot: "#c8102e", svg: 0.95, light: true },
  gray: { petal: "#f3a3ba", dot: "#c8102e", svg: 0.75 },
  white: { petal: "#f3a3ba", dot: "#c8102e", svg: 0.75 },
  blush: { petal: "#ffffff", dot: "#c8102e", svg: 0.85 },
};

const SVG = {
  sakura: { src: "/img/svg/sakura_v1.svg", w: 200, h: 200 },
  round: { src: "/img/svg/flower_02_round.svg", w: 200, h: 200 },
  outline: { src: "/img/svg/flower_03_outline.svg", w: 200, h: 200 },
  kasumi: { src: "/img/svg/kasumi_cloud_v1.svg", w: 240, h: 124 },
  cloud3: { src: "/img/svg/cloud_03_compact.svg", w: 180, h: 124 },
  cloud4: { src: "/img/svg/cloud_04_two_tier.svg", w: 260, h: 124 },
};

type Item = {
  kind: keyof typeof SVG | "petal" | "dot";
  x: number;
  y: number;
  size: string;
  rot: number;
  px: number;
  pxr: number;
  alpha: number;
  bob: boolean;
  pcOnly: boolean;
  depth: number;
};

// 決まった順に乱数を出す（seed が同じなら同じ並び）
function random(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeItems(seed: number, tone: Tone, small: number, big: boolean): Item[] {
  const r = random(seed);
  const between = (a: number, b: number) => a + (b - a) * r();
  const side = () => (r() < 0.5 ? between(-4, 18) : between(80, 100));
  const sign = () => (r() < 0.5 ? -1 : 1);
  const c = COLORS[tone];
  const items: Item[] = [];
  const base = { bob: false, pcOnly: false, depth: 0 };

  // 大きい霞雲（ゆっくり）
  if (!big) return smallItems();
  const clouds: (keyof typeof SVG)[] = ["kasumi", "cloud4", "cloud3"];
  for (let i = 0; i < 2; i++) {
    items.push({ ...base, kind: clouds[Math.floor(r() * 3)], x: side(), y: between(4, 88), size: `${between(8, 13).toFixed(1)}rem`, rot: 0, px: between(0.05, 0.11), pxr: 0, alpha: c.svg, depth: 0.3 });
  }
  // 大きい桜の線（うっすら・ゆっくり回る）
  items.push({ ...base, kind: "outline", x: side(), y: between(10, 80), size: `${between(6, 9).toFixed(1)}rem`, rot: between(-20, 20), px: between(0.08, 0.13), pxr: sign() * 0.015, alpha: c.svg * 0.6, depth: 0.4 });
  // 中くらいの桜
  for (let i = 0; i < 3; i++) {
    items.push({ ...base, kind: r() < 0.6 ? "sakura" : "round", x: side(), y: between(6, 92), size: `${between(2.2, 3.8).toFixed(1)}rem`, rot: between(-30, 30), px: between(0.16, 0.28), pxr: sign() * between(0.02, 0.045), alpha: Math.min(1, c.svg + 0.15), bob: r() < 0.5, depth: 0.7 });
  }
  return [...items, ...smallItems()];

  function smallItems(): Item[] {
    // 小さい花びらと点（速く・よく回る）
    const list: Item[] = [];
    for (let i = 0; i < small; i++) {
      const dot = r() < 0.3;
      list.push({
        ...base,
        kind: dot ? "dot" : "petal",
        x: r() < 0.75 ? side() : between(0, 100),
        y: between(0, 100),
        size: `${Math.round(dot ? between(6, 11) : between(12, 24))}px`,
        rot: between(0, 360),
        px: between(0.3, 0.55),
        pxr: dot ? 0 : sign() * between(0.05, 0.1),
        alpha: dot ? 0.4 : 0.85,
        bob: !dot && r() < 0.4,
        pcOnly: i % 2 === 1,
        depth: between(0.8, 1.2),
      });
    }
    return list;
  }
}

export default function Decos({ seed, tone, small = 8, big = true, mouse = false }: { seed: number; tone: Tone; small?: number; big?: boolean; mouse?: boolean }) {
  const c = COLORS[tone];
  const items = makeItems(seed, tone, small, big);
  return (
    <div className="rn-decos" data-px-root aria-hidden>
      {items.map((d, i) => {
        const style = {
          left: `${d.x}%`,
          top: `${d.y}%`,
          width: d.size,
          opacity: d.alpha,
          "--r": `${d.rot.toFixed(1)}deg`,
          "--i": i,
          "--c": d.kind === "dot" ? c.dot : c.petal,
        } as CSSProperties;
        const bob = d.bob ? " rn-dc-f" : "";
        // 雲はポンと出さず、はじめから置いておく
        const still = d.kind === "kasumi" || d.kind === "cloud3" || d.kind === "cloud4" ? " rn-dc--still" : "";
        return (
          <span
            key={i}
            className={`rn-dc${d.pcOnly ? " rn-dc--pc" : ""}${still}`}
            style={style}
            data-px={d.px.toFixed(3)}
            data-pxr={d.pxr ? d.pxr.toFixed(3) : undefined}
            data-depth={mouse ? d.depth.toFixed(2) : undefined}
          >
            <span className="rn-dc-i">
              {d.kind === "petal" || d.kind === "dot" ? (
                <span className={`rn-dc-${d.kind}${bob}`} />
              ) : (
                <Image
                  src={c.light ? SVG[d.kind].src.replace(".svg", "_light.svg") : SVG[d.kind].src}
                  alt=""
                  width={SVG[d.kind].w}
                  height={SVG[d.kind].h}
                  className={`rn-dc-svg${bob}`}
                />
              )}
            </span>
          </span>
        );
      })}
    </div>
  );
}
