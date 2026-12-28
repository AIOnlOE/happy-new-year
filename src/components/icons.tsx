// ============================================================
// FILE: src/components/icons.tsx — ICON NÚT BẤM + STICKER TẾT
// - Icon: icon nét mảnh cho nút. TetIcon: sticker vẽ chi tiết
//   (file ở public/assets/stickers/<tên>.webp).
// ============================================================
// Icon nét mảnh cho nút bấm và sticker Tết vẽ chi tiết.

// Nét vẽ từng icon nút bấm (tọa độ SVG 24x24), thêm icon mới thì thêm ở đây.
const ICON_PATHS: Record<string, string[]> = {
  home: ['M3 10.5 12 3l9 7.5', 'M5 9.5V21h14V9.5', 'M9.5 21v-6h5v6'],
  clock: ['M12 7v5l3 2'],
  image: [
    'M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z',
    'M3 16l5-5 4 4 3-3 6 6',
  ],
  sparkle: [
    'M12 3v3M12 18v3M3 12h3M18 12h3',
    'M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1',
  ],
  mail: ['M3 6h18v12H3z', 'M3 7l9 6 9-6'],
  music: ['M9 18V6l10-2v11'],
  pause: ['M8.5 5v14M15.5 5v14'],
  heart: [
    'M12 20.3S4 15.5 4 9.9A4.6 4.6 0 0 1 12 7a4.6 4.6 0 0 1 8 2.9c0 5.6-8 10.4-8 10.4z',
  ],
  cake: [
    'M4 21h16',
    'M5 21v-5h14v5',
    'M5 16c2.3 1.6 4.7-1.6 7 0s4.7-1.6 7 0',
    'M12 12V9',
  ],
  book: ['M6 3h13v18H6z', 'M6 3v18', 'M10 8h5M10 12h5'],
  check: ['M4.5 12.5l5 5L19.5 7'],
};

interface IconProps {
  name: string;
  className?: string;
}

// Icon nút bấm dùng chung: <Icon name="home" />.
export function Icon({ name, className = 'h-5 w-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`${className} shrink-0`}
      aria-hidden
    >
      {name === 'clock' && <circle cx="12" cy="12" r="8.5" />}
      {name === 'image' && <circle cx="8.5" cy="10" r="1.6" />}
      {name === 'sparkle' && <circle cx="12" cy="12" r="2.2" />}
      {name === 'music' && (
        <>
          <circle cx="6.5" cy="18" r="2.5" />
          <circle cx="16.5" cy="15" r="2.5" />
        </>
      )}
      {name === 'cake' && <circle cx="12" cy="6.5" r="1.6" />}
      {(ICON_PATHS[name] ?? []).map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}

// Trái tim hồng bay lên khi bấm Ôm cái nào.
export function HeartIcon({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path
        d="M12 20.3S4 15.5 4 9.9A4.6 4.6 0 0 1 12 7a4.6 4.6 0 0 1 8 2.9c0 5.6-8 10.4-8 10.4z"
        fill="#fb7185"
        stroke="#e11d48"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

interface TetIconProps {
  /** Tên sticker: lixi, banh, cam, phao, lan, dao, dua, phaohoa. */
  name: string;
  className?: string;
}

/** Sticker Tết vẽ chi tiết, file nằm ở public/assets/stickers. */
export function TetIcon({ name, className = 'h-10 w-10' }: TetIconProps) {
  const file = name === 'mai' ? 'dao' : name === 'lantern' ? 'lixi' : name;
  return (
    <img
      src={`/assets/stickers/${file}.webp`}
      alt=""
      aria-hidden
      draggable={false}
      className={`${className} object-contain`}
    />
  );
}

// Cánh hoa đào/mai rơi trang trí.
export function Petal({ size, color }: { size: number; color: string }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden>
      <path
        d="M12 2.5C7.5 7 5.5 12 12 21.5 18.5 12 16.5 7 12 2.5z"
        fill={color}
        opacity=".9"
      />
      <path
        d="M12 5v14"
        stroke="#fff"
        strokeOpacity=".45"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}
