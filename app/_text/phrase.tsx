import { Children, cloneElement, isValidElement, type ReactElement, type ReactNode } from "react";

/*
 * 日本語の文を、語の途中で折り返さないようにする。
 *
 * Safari は CSS の word-break: auto-phrase に対応していないので、CSS だけに頼らない。
 * 文のなかの「折り返してよい場所」に目に見えない区切り（ゼロ幅スペース）を入れ、
 * CSS 側は word-break: keep-all で、それ以外の場所では折り返さないようにする。
 * どのブラウザでも同じ位置で折れる。
 */

const ZWSP = "​";
const HIRA = /[ぁ-ゖ]/;
// 文の切れ目になる記号。このあとは、次が何であっても折り返してよい
const STOP = /[、。！？]/;
// 語の終わりに付く記号。このあとは、次が語の頭なら折り返してよい
const CLOSE = /[）」』】・]/;
// 語の頭になれる文字：漢字、カタカナ、英数字、開きかっこ
const HEAD = /[一-鿿々〆ヶァ-ヺ0-9A-Za-z０-９（「『【]/;
const KANJI = /[一-鿿々]/;
// 行の頭に置かない文字
const NO_START = /[、。！？）」』】・ー…〜：々ぁぃぅぇぉっゃゅょァィゥェォッャュョ]/;
// 次の語とひと続きで読む語（「その場で」など）。このあとでは折り返さない
const STICKY = ["その", "この", "あの", "どの"];

// ひらがなで始まる語。助詞などのあとに続くとき、この手前で折り返してよい
const HIRA_WORDS = [
  "まとめて", "ゆっくり", "きちんと", "もっと", "たくさん", "こちらで", "よかった", "すみやかに", "わからない",
  "ありませんか", "だからこそ", "しつこい",
];

// ひらがなをはさむ 1 語。途中では折り返さない
const COMPOUNDS = [
  "問い合わ", "申し出", "申し込", "取り扱", "取り引", "買い取", "受け付", "受け取", "持ち込", "引き取",
  "振り込", "立ち会", "見積も", "売り時", "売り場", "手続き", "お買取り", "出し入れ", "差し替", "組み合",
  "友だち", "目の前", "持ち運び", "読み取", "折り返", "切り抜", "使いかけ", "売るかどうか", "ご自宅", "お電話", "お手続き", "お支払い", "お取引",
];

/** 文字列に、折り返してよい場所の目印を入れる */
export function phraseText(text: string): string {
  // 1 語のなかの位置には目印を入れない
  const locked = new Set<number>();
  for (const word of COMPOUNDS) {
    for (let at = text.indexOf(word); at !== -1; at = text.indexOf(word, at + 1)) {
      for (let k = 1; k < word.length; k++) locked.add(at + k);
    }
  }
  let out = "";
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (i > 0 && c !== ZWSP && text[i - 1] !== ZWSP && !locked.has(i) && canBreak(text, i)) out += ZWSP;
    out += c;
  }
  return out;
}

function canBreak(text: string, i: number): boolean {
  const c = text[i];
  const prev = text[i - 1];
  if (prev === " " || c === " " || NO_START.test(c)) return false;
  if (STOP.test(prev)) return true;

  // 「その場で」「この金額」：連体詞のあとでは折らない
  const two = text.slice(Math.max(0, i - 2), i);
  if (STICKY.includes(two) && text.slice(Math.max(0, i - 3), i) !== "などの") return false;

  // ひらがなで始まる語のうち、手前で折ってよいもの（「片付けで|まとめて」）
  if (HIRA.test(prev) && HIRA_WORDS.some((word) => text.startsWith(word, i))) return true;

  const afterWord = HIRA.test(prev) || CLOSE.test(prev);
  if (!afterWord) return false;

  // 「お品物」「ご相談」の「お・ご」は次の漢字とひと続き
  const isPrefix = (ch: string | undefined, next: string | undefined) =>
    (ch === "お" || ch === "ご") && KANJI.test(next ?? "");
  if (isPrefix(prev, c) && !HIRA.test(text[i - 2] ?? "")) return false; // 「お|品物」にしない
  if (isPrefix(prev, c)) return false; // 「はお|気軽」にもしない（折るなら「お」の手前）
  if (isPrefix(c, text[i + 1])) return true; // 「まずは|お気軽に」

  return HEAD.test(c);
}

// この要素の手前には区切りを入れない
const NO_BREAK_BEFORE = new Set(["br", "sup", "sub", "small", "i"]);
// 中身に手を入れない要素
const SKIP = new Set(["svg", "script", "style", "i", "br", "img", "input", "textarea"]);

/** JSX のなかの文字列すべてに phraseText をかける */
export function phrased(node: ReactNode): ReactNode {
  if (typeof node === "string") return phraseText(node);
  if (Array.isArray(node)) {
    return Children.map(node, (child, i) => {
      const next = node[i + 1];
      // 「まとめて<em>出張査定</em>」のように、文字のすぐあとに要素が続くところでも折れるようにする
      if (typeof child === "string" && isValidElement(next) && !NO_BREAK_BEFORE.has(String(next.type))) {
        const last = child[child.length - 1] ?? "";
        const tail = HIRA.test(last) || STOP.test(last) || CLOSE.test(last) ? ZWSP : "";
        return phraseText(child) + tail;
      }
      return phrased(child);
    });
  }
  if (!isValidElement(node)) return node;
  const el = node as ReactElement<{ children?: ReactNode; "data-nophrase"?: boolean }>;
  if (typeof el.type === "string" && SKIP.has(el.type)) return el;
  if (el.props["data-nophrase"] || el.props.children == null) return el;
  return cloneElement(el, undefined, phrased(el.props.children));
}
