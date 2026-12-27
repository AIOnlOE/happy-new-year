// Các khối tương tác: pháo hoa, bao lì xì, sổ cái kế toán, terminal marketing.
import { useEffect, useRef, useState } from 'react';
import { TERMINAL_LINES, WISHES } from '../data/content';
import { Icon, TetIcon } from './icons';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  hue: number;
}

interface FireworksProps {
  /** Tự nổ liên tục khi đã giao thừa. */
  auto: boolean;
  still: boolean;
}

export function Fireworks({ auto, still }: FireworksProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const burstRef = useRef<(x: number, y: number) => void>(() => {});

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let frame = 0;
    const particles: Particle[] = [];

    const resize = () => {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    burstRef.current = (x, y) => {
      const baseHue = [0, 45, 330, 120, 200][Math.floor(Math.random() * 5)];
      for (let i = 0; i < 70; i++) {
        const angle = (i / 70) * Math.PI * 2;
        const speed = 1.6 + Math.random() * 3.4;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          hue: baseHue + Math.random() * 40,
        });
      }
    };

    const tick = () => {
      ctx.clearRect(0, 0, width, height);
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.035;
        p.vx *= 0.985;
        p.life -= 0.012;
        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue}, 95%, 65%, ${p.life})`;
        ctx.fill();
      }
      frame = requestAnimationFrame(tick);
    };
    tick();

    const interval =
      auto && !still
        ? window.setInterval(() => {
            burstRef.current(
              width * (0.15 + Math.random() * 0.7),
              height * (0.15 + Math.random() * 0.45),
            );
          }, 1100)
        : 0;

    return () => {
      cancelAnimationFrame(frame);
      window.clearInterval(interval);
      window.removeEventListener('resize', resize);
    };
  }, [auto, still]);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Chạm vào bầu trời để bắn pháo hoa"
      className="absolute inset-0 h-full w-full cursor-pointer touch-manipulation"
      onPointerDown={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        burstRef.current(event.clientX - rect.left, event.clientY - rect.top);
      }}
    />
  );
}

export function Lixi() {
  const [wish, setWish] = useState('');

  const open = () => {
    setWish(WISHES[Math.floor(Math.random() * WISHES.length)]);
  };

  return (
    <div className="glass-panel rounded-3xl p-5 text-center">
      <button
        onClick={open}
        aria-label="Mở bao lì xì nhận lời chúc"
        className="tet-wiggle-hover inline-block"
      >
        <TetIcon name="lixi" className="h-28 w-28 drop-shadow-[0_10px_20px_rgba(0,0,0,.4)]" />
      </button>
      <p className="mt-2 font-semibold text-amber-200">Bấm bao lì xì nhận lời chúc nè</p>
      {wish && (
        <p className="mx-auto mt-3 flex max-w-md items-center justify-center gap-2 rounded-2xl bg-amber-100 px-4 py-3 font-medium text-red-800">
          <TetIcon name="dao" className="h-8 w-8" />
          {wish}
        </p>
      )}
    </div>
  );
}

const LEDGER_ROWS: { label: string; value: string; tone: string }[] = [
  { label: 'Ghi có: niềm vui', value: '+ vô hạn', tone: 'text-green-300' },
  { label: 'Ghi có: lì xì nhận được', value: '+ mỏi tay', tone: 'text-green-300' },
  { label: 'Ghi nợ: deadline', value: 'xoá sổ', tone: 'text-rose-300' },
  { label: 'Ghi nợ: buồn vu vơ', value: 'kết chuyển sang thùng rác', tone: 'text-rose-300' },
];

export function Ledger() {
  return (
    <div className="glass-panel rounded-3xl p-5 text-left">
      <h3 className="flex items-center gap-2 text-lg font-bold text-amber-200">
        <Icon name="book" className="h-6 w-6 text-amber-300" />
        Sổ cái năm mới của Phương
      </h3>
      <table className="mt-3 w-full text-sm sm:text-base">
        <tbody>
          {LEDGER_ROWS.map((row) => (
            <tr key={row.label} className="border-b border-amber-200/15">
              <td className="py-2 pr-2">{row.label}</td>
              <td className={`py-2 text-right font-semibold ${row.tone}`}>{row.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-green-500/20 px-3 py-2 text-center font-bold text-green-200">
        <Icon name="check" className="h-5 w-5" />
        Cân đối: DƯ NIỀM VUI
      </p>
    </div>
  );
}

const CAMPAIGN_STATS: { label: string; value: string }[] = [
  { label: 'Reach niềm vui', value: '100%' },
  { label: 'CTR nụ cười', value: 'cực cao' },
  { label: 'Hashtag', value: '#TetNayCoPhuong' },
];

export function Terminal({ still }: { still: boolean }) {
  const [shown, setShown] = useState(still ? TERMINAL_LINES.length : 0);

  useEffect(() => {
    if (still) return;
    const id = window.setInterval(() => {
      setShown((value) => (value >= TERMINAL_LINES.length ? 0 : value + 1));
    }, 1100);
    return () => window.clearInterval(id);
  }, [still]);

  return (
    <div className="overflow-hidden rounded-3xl border border-green-400/30 bg-black/70 text-left shadow-xl">
      <div className="flex gap-1.5 bg-white/10 px-4 py-2.5">
        <span className="h-3 w-3 rounded-full bg-red-400" />
        <span className="h-3 w-3 rounded-full bg-amber-400" />
        <span className="h-3 w-3 rounded-full bg-green-400" />
      </div>
      <div className="min-h-[150px] p-4 font-mono text-[13px] leading-6 text-green-300 sm:text-sm">
        {TERMINAL_LINES.slice(0, shown).map((line) => (
          <p key={line}>{line}</p>
        ))}
        <span className="terminal-caret">|</span>
      </div>
      <div className="grid grid-cols-3 gap-2 border-t border-white/10 p-4 text-center text-xs sm:text-sm">
        {CAMPAIGN_STATS.map((stat) => (
          <div key={stat.label}>
            <p className="text-white/60">{stat.label}</p>
            <p className="font-bold text-amber-300">{stat.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
