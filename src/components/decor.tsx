// ============================================================
// FILE: src/components/decor.tsx — TRANG TRÍ TẾT + CHIBI
// - Đèn lồng/câu đối/hoa rơi/đầu lân: component Decor.
// - Dải sticker: IconRow. Chibi góc phải: Chibi (câu thoại ở content.ts).
// ============================================================
// Trang trí Tết: đèn lồng, câu đối, hoa rơi, đầu lân bay và chibi.
import { useMemo, useRef, useState } from 'react';
import { CHIBI_LINES } from '../data/content';
import { Petal, TetIcon } from './icons';

// Một chiếc đèn lồng đỏ đung đưa, label là chữ Phúc/Lộc/Thọ/Hỉ.
function Lantern({ label, delay = '0s' }: { label: string; delay?: string }) {
  return (
    <div className="tet-lantern flex flex-col items-center" style={{ animationDelay: delay }}>
      <span className="block h-8 w-px bg-amber-300/70 sm:h-12" />
      <span className="flex h-11 w-10 items-center justify-center rounded-[45%] border-2 border-amber-300 bg-gradient-to-b from-red-500 via-red-600 to-red-800 text-sm font-bold text-amber-200 shadow-[0_0_24px_rgba(220,38,38,.65)] sm:h-14 sm:w-12">
        {label}
      </span>
      <span className="mt-0.5 block h-4 w-1 rounded bg-amber-400/90" />
    </div>
  );
}

// Màu cánh hoa đào/mai rơi.
const PETAL_COLORS = ['#f9a8d4', '#fde047', '#fbcfe8', '#fda4af', '#fef08a'];

// Lớp trang trí phủ toàn trang; still=true thì tắt chuyển động.
export function Decor({ still }: { still: boolean }) {
  const petals = useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => ({
        left: `${(i * 61) % 100}%`,
        size: 13 + ((i * 7) % 12),
        delay: `${(i % 8) * 1.7}s`,
        duration: `${11 + ((i * 13) % 9)}s`,
        color: PETAL_COLORS[i % PETAL_COLORS.length],
      })),
    [],
  );

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-10 overflow-hidden">
      <div className="absolute left-2 top-0 sm:left-8">
        <Lantern label="福" />
      </div>
      <div className="absolute left-[24%] top-0 hidden lg:block">
        <Lantern label="禄" delay=".7s" />
      </div>
      <div className="absolute right-2 top-0 sm:right-8">
        <Lantern label="寿" delay=".4s" />
      </div>
      <div className="absolute right-[24%] top-0 hidden lg:block">
        <Lantern label="喜" delay="1.1s" />
      </div>

      <div className="tet-couplet absolute left-3 top-1/3 hidden rounded-md border border-amber-300/70 bg-red-700/85 px-1.5 py-4 text-sm font-bold text-amber-200 lg:block">
        Phúc đầy nhà · Lộc đầy tay
      </div>
      <div className="tet-couplet absolute right-3 top-1/3 hidden rounded-md border border-amber-300/70 bg-red-700/85 px-1.5 py-4 text-sm font-bold text-amber-200 lg:block">
        Xuân sang rực rỡ · Tết đến an vui
      </div>

      {!still && (
        <div className="tet-dragon absolute left-0 top-[42%] opacity-90">
          <img
            src="/assets/stickers/lan.webp"
            alt=""
            draggable={false}
            className="w-14 object-contain drop-shadow-[0_8px_16px_rgba(0,0,0,.45)] sm:w-20"
          />
        </div>
      )}

      {!still &&
        petals.map((petal, i) => (
          <span
            key={i}
            className="tet-petal absolute top-0 select-none"
            style={{
              left: petal.left,
              animationDelay: petal.delay,
              animationDuration: petal.duration,
            }}
          >
            <Petal size={petal.size} color={petal.color} />
          </span>
        ))}
    </div>
  );
}

// Danh sách sticker Tết trong public/assets/stickers (không ghi đuôi .webp).
const STICKERS = ['lixi', 'banh', 'cam', 'phao', 'lan', 'dao', 'dua', 'phaohoa'];

// Dải 8 sticker Tết nhảy bob ở đầu mỗi cảnh.
export function IconRow() {
  return (
    <div aria-hidden className="flex flex-wrap items-end justify-center gap-2 sm:gap-3">
      {STICKERS.map((name, i) => (
        <span
          key={name}
          className="tet-bob inline-block"
          style={{ animationDelay: `${i * 0.28}s` }}
        >
          <TetIcon
            name={name}
            className="h-12 w-12 drop-shadow-[0_6px_12px_rgba(0,0,0,.4)] sm:h-16 sm:w-16"
          />
        </span>
      ))}
    </div>
  );
}

/** Chibi áo dài đỏ ở góc phải, bấm vào là nhảy và nói chuyện. */
export function Chibi() {
  const [line, setLine] = useState('');
  const [imageError, setImageError] = useState(false);
  const timer = useRef(0);

  // Bấm chibi: nói một câu ngẫu nhiên, 3,2 giây sau tự ẩn.
  const poke = () => {
    setLine(CHIBI_LINES[Math.floor(Math.random() * CHIBI_LINES.length)]);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setLine(''), 3200);
  };

  return (
    <div className="fixed bottom-4 right-3 z-30 flex flex-col items-end sm:bottom-6 sm:right-6 lg:right-16">
      {line && (
        <p className="mb-2 flex max-w-[220px] items-center gap-1.5 rounded-2xl rounded-br-sm bg-amber-100 px-3 py-2 text-sm font-semibold text-red-800 shadow-lg">
          <TetIcon name="dao" className="h-6 w-6" />
          {line}
        </p>
      )}
      <button onClick={poke} aria-label="Chạm vào chibi Tết" className="chibi-dance block">
        {imageError ? (
          <span className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-amber-300 bg-red-700 shadow-xl">
            <TetIcon name="lixi" className="h-14 w-14" />
          </span>
        ) : (
          <img
            src="/assets/stickers/chibi-tet.png"
            alt="Chibi áo dài đỏ cầm lì xì"
            onError={() => setImageError(true)}
            draggable={false}
            className="h-24 w-auto drop-shadow-[0_10px_20px_rgba(0,0,0,.45)] sm:h-36"
          />
        )}
      </button>
    </div>
  );
}
