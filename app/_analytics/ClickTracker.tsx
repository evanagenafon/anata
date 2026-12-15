"use client";

import { useEffect } from "react";
import { sendGAEvent } from "@next/third-parties/google";
import { YJ_CONV_IO, YJ_CONV_LABELS } from "./yahooAds";

// 押された場所を、ページ内のどのあたりかで言い表す
function placeOf(el: Element): string {
  if (el.closest(".sc-dock")) return "dock";
  if (el.closest(".sc-side")) return "side";
  if (el.closest("header")) return "header";
  if (el.closest("footer")) return "footer";
  return el.closest("section[id]")?.id || "other";
}

// Microsoft Clarity のタグが読み込まれていれば window.clarity がある（本番だけ）
type ClarityFn = (command: "event" | "set", ...args: string[]) => void;

// LINEヤフー広告のサイトジェネラルタグが読み込まれていれば window.ytag がある（本番だけ）
type YtagFn = (command: { type: string; config: Record<string, string> }) => void;

/**
 * 電話・LINE・Googleマップのリンクが押された回数を GA4 に送る。
 * Clarity にも同じ名前のイベントとして送り、押した人の録画だけを絞り込めるようにする。
 * 電話と LINE は、LINEヤフー広告にもコンバージョンとして送る（マップは送らない）。
 * LINE のリンクは新しいタブで開くので、送っている途中でページが閉じることはない。
 * リンク 1 つずつに仕掛けず、ページ全体のクリックをここで拾う。
 */
export default function ClickTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.("a[href]");
      if (!link) return;
      const href = link.getAttribute("href") ?? "";
      const event = href.startsWith("tel:")
        ? "tel_click"
        : /^https:\/\/(lin\.ee|line\.me)\//.test(href)
          ? "line_click"
          : /^https:\/\/(www\.google\.[a-z.]+\/maps|maps\.google\.|maps\.app\.goo\.gl|goo\.gl\/maps)/.test(href)
            ? "map_click"
            : null;
      if (!event) return;
      const place = placeOf(link);
      sendGAEvent("event", event, { place, page_path: window.location.pathname });
      const clarity = (window as unknown as { clarity?: ClarityFn }).clarity;
      if (typeof clarity === "function") {
        clarity("event", event);
        clarity("set", "click_place", place);
      }
      const label = YJ_CONV_LABELS[event];
      const ytag = (window as unknown as { ytag?: YtagFn }).ytag;
      if (label && typeof ytag === "function") {
        ytag({
          type: "yjad_conversion",
          config: {
            yahoo_ydn_conv_io: YJ_CONV_IO,
            yahoo_ydn_conv_label: label,
            yahoo_ydn_conv_transaction_id: "",
            yahoo_ydn_conv_value: "0",
          },
        });
      }
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}
