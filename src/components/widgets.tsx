// ============================================================
// FILE: src/components/widgets.tsx — PHÁO HOA + RÚT QUẺ + SỔ CÁI + TERMINAL
// - Quẻ/lời chúc sửa ở src/data/content.ts (FORTUNES), logic rút quẻ ở Lixi.
// - Sổ cái: LEDGER_ROWS. Terminal: TERMINAL_LINES trong content.ts.
// ============================================================
// Các khối tương tác: pháo hoa, bao lì xì, sổ cái kế toán, terminal marketing.
import { useEffect, useRef, useState } from 'react';
import { FORTUNES, TERMINAL_LINES, type Fortune } from '../data/content';
import { Icon, TetIcon } from './icons';

// Một hạt pháo hoa trên canvas.
interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  hue: number;
}

// Một quả pháo đang bay từ dưới lên trời, tới điểm hẹn thì nổ.
interface Rocket {
  x: number;
  y: number;
  vy: number;
  targetY: number;
  hue: number;
}

interface FireworksProps {
  /** Tự nổ liên tục khi đã giao thừa. */
  auto: boolean;
  still: boolean;
}

// Bầu trời pháo hoa: chạm để bắn, auto=true thì giao thừa tự nổ.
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
    const rockets: Rocket[] = [];

    const resize = () => {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const explode = (x: number, y: number, baseHue: number) => {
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

    // Phóng một quả pháo từ mép dưới bay lên trời, tới điểm hẹn thì nổ.
    burstRef.current = (x, y) => {
      rockets.push({
        x,
        y: height,
        vy: -(9 + Math.random() * 3),
        targetY: y,
        hue: [0, 45, 330, 120, 200][Math.floor(Math.random() * 5)],
      });
    };

    const tick = () => {
      ctx.clearRect(0, 0, width, height);
      for (let i = rockets.length - 1; i >= 0; i--) {
        const rocket = rockets[i];
        rocket.y += rocket.vy;
        rocket.vy += 0.12;
        // Vệt lửa vàng phía sau quả pháo đang bay lên.
        ctx.beginPath();
        ctx.arc(rocket.x, rocket.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${rocket.hue}, 95%, 70%, 1)`;
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(rocket.x, rocket.y + 4);
        ctx.lineTo(rocket.x, rocket.y + 26);
        ctx.strokeStyle = 'hsla(45, 100%, 65%, 0.75)';
        ctx.lineWidth = 2.5;
        ctx.stroke();
        if (rocket.y <= rocket.targetY || rocket.vy >= -1) {
          explode(rocket.x, rocket.y, rocket.hue);
          rockets.splice(i, 1);
        }
      }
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

    if (auto && !still) {
      for (let i = 0; i < 5; i++) {
        window.setTimeout(() => {
          burstRef.current(
            width * (0.15 + Math.random() * 0.7),
            height * (0.15 + Math.random() * 0.4),
          );
        }, i * 450);
      }
    }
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

// 3 bao lì xì để chọn.
const ENVELOPE_INDEXES = [0, 1, 2];

/** Mini-game rút quẻ đầu năm: chọn 1 trong 3 bao lì xì, không lưu dữ liệu. */
// Mini-game rút quẻ: chọn 1 trong 3 bao, ra quẻ + điểm may mắn cộng dồn.
export function Lixi() {
  const [selected, setSelected] = useState<number | null>(null);
  const [fortune, setFortune] = useState<Fortune | null>(null);
  const [lastFortuneTitle, setLastFortuneTitle] = useState('');
  const [totalPoints, setTotalPoints] = useState(0);
  const [drawCount, setDrawCount] = useState(0);

  const openEnvelope = (index: number) => {
    if (fortune) return;
    const pool = FORTUNES.filter((item) => item.title !== lastFortuneTitle);
    const nextFortune = pool[Math.floor(Math.random() * pool.length)];
    setSelected(index);
    setFortune(nextFortune);
    setLastFortuneTitle(nextFortune.title);
    setTotalPoints((value) => value + nextFortune.points);
    setDrawCount((value) => value + 1);
  };

  const drawAgain = () => {
    setSelected(null);
    setFortune(null);
  };

  return (
    <div className="glass-panel rounded-3xl p-5 text-center">
      <p className="text-lg font-bold text-amber-200">Rút quẻ đầu năm nè Phương</p>
      <p className="mt-1 text-sm text-white/80">
        Bấm bao lì xì nhận lời chúc nè — chọn 1 trong 3 bao nhé
      </p>

      <div className="mx-auto mt-4 grid max-w-md grid-cols-3 gap-2 sm:gap-4">
        {ENVELOPE_INDEXES.map((index) => {
          const isSelected = selected === index;
          const isDimmed = fortune !== null && !isSelected;
          return (
            <button
              key={index}
              type="button"
              onClick={() => openEnvelope(index)}
              disabled={fortune !== null}
              aria-pressed={isSelected}
              aria-label={`Mở bao lì xì ${index + 1} nhận lời chúc`}
              className={`flex min-h-[112px] flex-col items-center justify-center rounded-3xl border px-2 py-3 transition motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-300/70 ${
                isSelected
                  ? 'border-amber-300 bg-amber-300/20 ring-2 ring-amber-300/70'
                  : 'border-white/10 bg-white/5'
              } ${isDimmed ? 'opacity-45' : ''} ${
                fortune ? 'cursor-default' : 'motion-safe:hover:-translate-y-1'
              }`}
            >
              <TetIcon
                name="lixi"
                className="h-20 w-20 drop-shadow-[0_10px_20px_rgba(0,0,0,.4)] sm:h-24 sm:w-24"
              />
              <span className="mt-1 text-sm font-semibold text-amber-100">
                Bao {index + 1}
              </span>
            </button>
          );
        })}
      </div>

      <div aria-live="polite">
        {fortune && (
          <div className="mx-auto mt-4 max-w-md rounded-3xl bg-amber-100 px-4 py-4 text-red-800 shadow-lg">
            <div className="flex justify-center">
              <TetIcon name={fortune.sticker} className="h-16 w-16" />
            </div>
            <p className="mt-1 text-lg font-extrabold">{fortune.title}</p>
            <p className="mt-1 font-medium">{fortune.wish}</p>
            <p className="mt-3">
              <span className="inline-block rounded-full bg-red-700 px-3 py-1 text-sm font-bold text-amber-100">
                +{fortune.points} điểm may mắn
              </span>
            </p>
            <p className="mt-2 text-sm font-medium text-red-700">{fortune.ledger}</p>
          </div>
        )}
      </div>

      {drawCount > 0 && (
        <p className="mt-3 text-sm font-semibold text-amber-200">
          Tổng may mắn phiên này: {totalPoints} điểm · {drawCount} lượt rút
        </p>
      )}

      {fortune && (
        <button
          type="button"
          onClick={drawAgain}
          className="mt-3 min-h-[44px] rounded-full bg-amber-400 px-5 py-2 font-bold text-red-900 transition motion-reduce:transition-none motion-safe:hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-300/70"
        >
          Rút quẻ nữa
        </button>
      )}
    </div>
  );
}

// Các dòng sổ cái năm mới (ghi có/ghi nợ). Sửa chữ sổ cái tại đây.
const LEDGER_ROWS: { label: string; value: string; tone: string }[] = [
  { label: 'Ghi có: niềm vui', value: '+ vô hạn', tone: 'text-green-300' },
  { label: 'Ghi có: lì xì nhận được', value: '+ mỏi tay', tone: 'text-green-300' },
  { label: 'Ghi nợ: deadline', value: 'xoá sổ', tone: 'text-rose-300' },
  { label: 'Ghi nợ: buồn vu vơ', value: 'kết chuyển sang thùng rác', tone: 'text-rose-300' },
];

// Thẻ Sổ cái năm mới của Phương ở trang chủ.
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

// Chỉ số marketing vui: Reach / CTR / Hashtag.
const CAMPAIGN_STATS: { label: string; value: string }[] = [
  { label: 'Reach niềm vui', value: '100%' },
  { label: 'CTR nụ cười', value: 'cực cao' },
  { label: 'Hashtag', value: '#TetNayCoPhuong' },
];

// Terminal tự gõ từng dòng lệnh chúc Tết.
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

// ===== Quẻ đầu năm: lắc ống quẻ, một que bay ra, hiện lời quẻ =====
// Nội dung quẻ sửa ở src/data/content.ts (FORTUNES).
export function QueDauNam() {
  const [phase, setPhase] = useState<'idle' | 'shaking' | 'revealed'>('idle');
  const [fortune, setFortune] = useState<Fortune | null>(null);
  const [lastTitle, setLastTitle] = useState('');
  const [drawCount, setDrawCount] = useState(0);
  const [totalPoints, setTotalPoints] = useState(0);

  // Lắc ống khoảng 1 giây rồi một que quẻ bay ra.
  const draw = () => {
    if (phase === 'shaking') return;
    setPhase('shaking');
    window.setTimeout(() => {
      const pool = FORTUNES.filter((item) => item.title !== lastTitle);
      const next = pool[Math.floor(Math.random() * pool.length)];
      setFortune(next);
      setLastTitle(next.title);
      setDrawCount((value) => value + 1);
      setTotalPoints((value) => value + next.points);
      setPhase('revealed');
    }, 1000);
  };

  return (
    <div className="glass-panel mx-auto max-w-2xl rounded-[2rem] p-6 text-center sm:p-8">
      <h3 className="font-display text-3xl font-bold text-amber-200 sm:text-4xl">
        Quẻ đầu năm cho Phương
      </h3>
      <p className="mx-auto mt-2 max-w-md text-amber-100/85">
        Đầu năm lắc ống quẻ một cái, xem năm 2027 của Phương rực rỡ tới mức nào nè.
      </p>

      <button
        onClick={draw}
        aria-label="Lắc ống quẻ đầu năm"
        className="group mx-auto mt-8 block"
      >
        <span className={`tet-que-tube ${phase === 'shaking' ? 'tet-que-shaking' : ''}`}>
          <span className="tet-que-sticks" aria-hidden>
            <i style={{ transform: 'rotate(-14deg)' }} />
            <i style={{ transform: 'rotate(-7deg)' }} />
            <i />
            <i style={{ transform: 'rotate(7deg)' }} />
            <i style={{ transform: 'rotate(14deg)' }} />
          </span>
          {phase === 'revealed' && fortune && (
            <span className="tet-que-stick-out">{fortune.title}</span>
          )}
          <span className="tet-que-body">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-amber-400 text-3xl font-bold text-red-800 shadow-lg">
              福
            </span>
          </span>
        </span>
        <span className="mt-5 block font-semibold text-amber-200">
          {phase === 'shaking'
            ? 'Đang lắc quẻ, chờ xíu nè…'
            : phase === 'revealed'
              ? 'Lắc nữa để xin quẻ khác'
              : 'Bấm vào ống quẻ để lắc nè Phương'}
        </span>
      </button>

      {phase === 'revealed' && fortune && (
        <article className="polaroid-paper tet-letter-reveal mx-auto mt-7 max-w-xl rounded-2xl p-6 text-left shadow-2xl">
          <div className="flex items-center gap-3">
            <TetIcon name={fortune.sticker} className="h-14 w-14 shrink-0" />
            <div>
              <p className="font-display text-2xl font-bold text-red-800">{fortune.title}</p>
              <p className="text-sm font-semibold text-stone-500">
                Điểm may mắn: {fortune.points}/100
              </p>
            </div>
          </div>
          <p className="mt-4 leading-relaxed">{fortune.wish}</p>
          <p className="mt-3 border-t border-dashed border-stone-300 pt-3 text-sm italic text-stone-600">
            {fortune.ledger}
          </p>
        </article>
      )}

      {drawCount > 0 && (
        <p className="mt-5 text-sm font-semibold text-amber-200/90">
          Đã xin {drawCount} quẻ · tổng {totalPoints} điểm may mắn ghi có cho Phương
        </p>
      )}
    </div>
  );
}
