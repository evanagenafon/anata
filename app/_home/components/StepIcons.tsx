import type { ReactNode } from "react";

/*
 * 「ご来店 → 無料査定 → 現金でお支払い」の丸の中のアイコン。
 * 線の色は currentColor なので、パネルの色（--pc）にそろう。
 * 同じ絵を public/img/renewal/icons/*.svg にも置いている。
 */

function Svg({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="rn-step-svg"
      aria-hidden
    >
      {children}
    </svg>
  );
}

// お店
export function VisitIcon() {
  return (
    <Svg>
      <path d="M10 24L15 13H49L54 24Q48.5 30 43 24Q37.5 30 32 24Q26.5 30 21 24Q15.5 30 10 24Z" />
      <path d="M14 28V52H50V28" />
      <path d="M27 52V38H37V52" />
    </Svg>
  );
}

// 宝石とルーペ
export function AppraiseIcon() {
  return (
    <Svg>
      <path d="M10 22L17 12H37L44 22L27 44Z" />
      <path d="M10 22H44M22 12L19 22L27 44M32 12L35 22L27 44" />
      <circle cx="44" cy="43" r="10" fill="#fff" />
      <path d="M51 50L58 57" strokeWidth={3.2} />
      <path d="M52 4V14M47 9H57M8 36V42M5 39H11" strokeWidth={1.5} />
    </Svg>
  );
}

// お札と硬貨
export function CashIcon() {
  return (
    <Svg>
      <path d="M12 18V12H52V36H46" />
      <rect x="6" y="18" width="40" height="24" rx="2.5" fill="#fff" />
      <circle cx="26" cy="30" r="7.5" />
      <path d="M22.8 25.6L26 29.6L29.2 25.6M26 29.6V35M23 30.6H29M23 33H29" strokeWidth={1.6} />
      <path d="M35 46V54A11 4.5 0 0 0 57 54V46" fill="#fff" />
      <ellipse cx="46" cy="46" rx="11" ry="4.5" fill="#fff" />
      <path d="M35 50A11 4.5 0 0 0 57 50" />
    </Svg>
  );
}
