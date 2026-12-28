// Cổng Hội Xuân: tấm vé giấy là trung tâm, chibi gác cổng kiểm tra mã vé.
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type FormEvent,
} from 'react';

const ACCEPTED_PASSWORDS = ['2404', '24/04', '24042006'];

const CONFETTI_PIECES = [
  { x: '-160px', y: '-130px', rotate: '-140deg', delay: '0ms', color: '#dc2626' },
  { x: '-110px', y: '-170px', rotate: '120deg', delay: '35ms', color: '#f59e0b' },
  { x: '-55px', y: '-190px', rotate: '-90deg', delay: '70ms', color: '#facc15' },
  { x: '10px', y: '-200px', rotate: '160deg', delay: '20ms', color: '#fb7185' },
  { x: '70px', y: '-180px', rotate: '-150deg', delay: '55ms', color: '#dc2626' },
  { x: '125px', y: '-150px', rotate: '95deg', delay: '90ms', color: '#f59e0b' },
  { x: '165px', y: '-100px', rotate: '-115deg', delay: '45ms', color: '#facc15' },
  { x: '-175px', y: '-45px', rotate: '75deg', delay: '80ms', color: '#fb7185' },
  { x: '175px', y: '-40px', rotate: '-75deg', delay: '65ms', color: '#dc2626' },
  { x: '-135px', y: '35px', rotate: '-170deg', delay: '105ms', color: '#f59e0b' },
  { x: '140px', y: '40px', rotate: '170deg', delay: '115ms', color: '#facc15' },
  { x: '0px', y: '-145px', rotate: '210deg', delay: '125ms', color: '#fff7ed' },
];

const PETALS = [
  { left: '6%', delay: '0s', duration: '11s', size: 14 },
  { left: '16%', delay: '2.4s', duration: '13s', size: 11 },
  { left: '28%', delay: '5s', duration: '12s', size: 16 },
  { left: '42%', delay: '1.2s', duration: '14s', size: 10 },
  { left: '57%', delay: '4s', duration: '11.5s', size: 15 },
  { left: '69%', delay: '0.7s', duration: '13.5s', size: 12 },
  { left: '81%', delay: '3.1s', duration: '12.5s', size: 16 },
  { left: '92%', delay: '6s', duration: '14.5s', size: 11 },
];

const LANTERNS = [
  { left: '8%', delay: '0s', scale: 1 },
  { left: '24%', delay: '0.8s', scale: 0.78 },
  { left: '72%', delay: '0.4s', scale: 0.82 },
  { left: '88%', delay: '1.1s', scale: 1.05 },
];

export function Login({ onDone }: { onDone: () => void }) {
  const [username, setUsername] = useState('Thu Phương');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [shaking, setShaking] = useState(false);
  const [celebrating, setCelebrating] = useState(false);
  const usernameRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const successTimerRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    return () => {
      window.clearTimeout(successTimerRef.current);
    };
  }, []);

  const fail = (message: string, field: 'username' | 'password') => {
    setError(message);
    setShaking(false);
    window.requestAnimationFrame(() => {
      setShaking(true);
    });

    if (field === 'username') {
      usernameRef.current?.focus();
      usernameRef.current?.select();
      return;
    }

    passwordRef.current?.focus();
    passwordRef.current?.select();
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();

    if (celebrating) {
      return;
    }

    const name = username.trim().toLowerCase();
    if (!name.includes('phương') && !name.includes('phuong')) {
      fail('Vé này ghi tên người khác mà... thử lại nha', 'username');
      return;
    }

    if (!ACCEPTED_PASSWORDS.includes(password.trim())) {
      fail('Mã vé chưa khớp sổ của tớ. Gợi ý nhỏ: ngày sinh đó.', 'password');
      return;
    }

    setError('');
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    if (prefersReducedMotion) {
      onDone();
      return;
    }

    setCelebrating(true);
    successTimerRef.current = window.setTimeout(onDone, 1500);
  };

  const speech = celebrating
    ? 'Đúng vị khách rồi, mời vào hội!'
    : error || 'Đưa vé tớ kiểm tra cho nè.';

  const inputClass =
    'mt-1.5 min-h-[52px] w-full rounded-xl border-2 border-dashed border-red-900/30 bg-amber-50/90 py-3 text-base font-semibold text-red-950 outline-none transition placeholder:text-red-900/35 focus:border-red-700 disabled:cursor-wait disabled:opacity-70';

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[radial-gradient(circle_at_50%_0%,#b91c1c_0%,#7f1d1d_45%,#450a0a_100%)]">
      <div
        aria-hidden="true"
        className={`login-gate-wing left-0 hidden md:flex ${
          celebrating ? '-translate-x-full' : 'translate-x-0'
        }`}
      >
        <span className="tet-couplet font-display text-2xl font-bold text-amber-200">
          Xuân về lộc biếc đầy sân
        </span>
      </div>
      <div
        aria-hidden="true"
        className={`login-gate-wing right-0 hidden md:flex ${
          celebrating ? 'translate-x-full' : 'translate-x-0'
        }`}
      >
        <span className="tet-couplet font-display text-2xl font-bold text-amber-200">
          Tết đến niềm vui ngập lối
        </span>
      </div>

      {LANTERNS.map((lantern) => (
        <div
          key={lantern.left}
          aria-hidden="true"
          className="login-lantern"
          style={{
            left: lantern.left,
            animationDelay: lantern.delay,
            transform: `scale(${lantern.scale})`,
          }}
        >
          <span />
        </div>
      ))}

      {PETALS.map((petal) => (
        <span
          key={petal.left}
          aria-hidden="true"
          className="login-petal tet-petal"
          style={{
            left: petal.left,
            width: petal.size,
            height: petal.size,
            animationDelay: petal.delay,
            animationDuration: petal.duration,
          }}
        />
      ))}

      <img
        src="/assets/stickers/dao.webp"
        alt=""
        aria-hidden="true"
        draggable={false}
        className="pointer-events-none absolute bottom-6 left-5 hidden h-24 w-auto opacity-90 sm:block"
      />
      <img
        src="/assets/stickers/phaohoa.webp"
        alt=""
        aria-hidden="true"
        draggable={false}
        className="pointer-events-none absolute bottom-8 right-5 hidden h-24 w-auto opacity-90 sm:block"
      />

      <div className="relative z-10 flex min-h-full items-center justify-center px-4 py-8">
        <div className="w-full max-w-4xl">
          <div className="relative z-20 -mb-4 flex items-end gap-3 pl-1 sm:pl-12">
            <img
              src="/assets/stickers/chibi-tet.png"
              alt="Chibi áo dài gác cổng Hội Xuân"
              draggable={false}
              className="login-chibi-hop h-28 w-auto drop-shadow-xl sm:h-36"
            />
            <p
              aria-live="polite"
              className="login-bubble relative mb-8 max-w-[15rem] rounded-2xl bg-amber-50 px-4 py-3 text-sm font-bold leading-6 text-red-950 shadow-xl sm:max-w-xs"
            >
              {speech}
            </p>
          </div>

          <div className="drop-shadow-[0_24px_45px_rgba(0,0,0,0.45)]">
            <form
              onSubmit={submit}
              onAnimationEnd={(event) => {
                if (event.target === event.currentTarget) {
                  setShaking(false);
                }
              }}
              className={`login-ticket relative overflow-hidden bg-[linear-gradient(135deg,#fef3c7_0%,#fde68a_55%,#fcd34d_100%)] text-red-950 ${
                shaking ? 'login-shake' : ''
              }`}
            >
              {celebrating && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
                >
                  {CONFETTI_PIECES.map((piece, index) => (
                    <span
                      key={`${piece.x}-${piece.y}-${index}`}
                      className="login-confetti"
                      style={
                        {
                          '--login-x': piece.x,
                          '--login-y': piece.y,
                          '--login-rotate': piece.rotate,
                          animationDelay: piece.delay,
                          backgroundColor: piece.color,
                        } as CSSProperties
                      }
                    />
                  ))}
                  <img
                    src="/assets/stickers/lixi.webp"
                    alt=""
                    draggable={false}
                    className="login-sticker-pop absolute left-[10%] top-[16%] h-16 w-auto"
                  />
                  <img
                    src="/assets/stickers/phao.webp"
                    alt=""
                    draggable={false}
                    className="login-sticker-pop absolute right-[12%] top-[14%] h-16 w-auto"
                    style={{ animationDelay: '120ms' }}
                  />
                  <div className="login-stamp absolute left-1/2 top-1/2 z-30 flex h-36 w-36 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border-4 border-double border-red-700 bg-red-50/25 text-center font-black uppercase leading-tight text-red-700">
                    <span className="text-xl">Đã duyệt</span>
                    <span className="mt-1 px-3 text-xs tracking-widest">
                      Dư niềm vui
                    </span>
                  </div>
                </div>
              )}

              <div className="flex flex-col sm:flex-row">
                <div className="relative flex-1 p-6 pt-8 sm:p-9 sm:pt-10">
                  <div className="flex items-start justify-between gap-4">
                    <p className="text-xs font-black uppercase tracking-[0.28em] text-red-800/70">
                      Hội Xuân · Đinh Mùi 2027
                    </p>
                    <img
                      src="/assets/stickers/dao.webp"
                      alt=""
                      aria-hidden="true"
                      draggable={false}
                      className="-mt-3 h-12 w-auto"
                    />
                  </div>

                  <h1 className="font-display mt-2 text-4xl font-black leading-tight text-red-900 sm:text-6xl">
                    Vé vào Hội Xuân
                  </h1>
                  <p className="mt-3 max-w-xl text-base font-semibold leading-7 text-red-950/75 sm:text-lg">
                    Hội xuân này chỉ mở cửa cho một vị khách. Đoán xem là ai?
                  </p>

                  <div className="mt-7 grid gap-5">
                    <div>
                      <label
                        htmlFor="login-username"
                        className="text-sm font-black uppercase tracking-wider text-red-900"
                      >
                        Tên vị khách
                      </label>
                      <input
                        ref={usernameRef}
                        id="login-username"
                        value={username}
                        onChange={(event) => setUsername(event.target.value)}
                        type="text"
                        autoComplete="name"
                        disabled={celebrating}
                        aria-invalid={Boolean(error)}
                        aria-describedby={error ? 'login-error' : undefined}
                        className={`${inputClass} px-4`}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="login-password"
                        className="text-sm font-black uppercase tracking-wider text-red-900"
                      >
                        Mã vé
                      </label>
                      <div className="relative">
                        <input
                          ref={passwordRef}
                          id="login-password"
                          value={password}
                          onChange={(event) => setPassword(event.target.value)}
                          type={showPassword ? 'text' : 'password'}
                          inputMode="numeric"
                          placeholder="••••"
                          autoComplete="current-password"
                          disabled={celebrating}
                          aria-invalid={Boolean(error)}
                          aria-describedby={
                            error
                              ? 'login-password-hint login-error'
                              : 'login-password-hint'
                          }
                          className={`${inputClass} pl-4 pr-20`}
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword((current) => !current)}
                          disabled={celebrating}
                          aria-label={showPassword ? 'Ẩn mã vé' : 'Hiện mã vé'}
                          aria-pressed={showPassword}
                          className="absolute right-1.5 top-1/2 mt-0.5 min-h-11 min-w-16 -translate-y-1/2 rounded-lg px-3 text-sm font-black text-red-800 transition hover:bg-red-700/10 focus-visible:bg-red-700/10 disabled:cursor-wait disabled:opacity-60"
                        >
                          {showPassword ? 'Ẩn' : 'Hiện'}
                        </button>
                      </div>
                      <p
                        id="login-password-hint"
                        className="mt-2 text-sm font-semibold leading-6 text-red-950/65"
                      >
                        mã vé là ngày sinh của vị khách, 4 số liền nhau
                      </p>
                    </div>
                  </div>

                  {error && (
                    <p id="login-error" role="alert" className="sr-only">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={celebrating}
                    className="mt-7 min-h-[56px] w-full rounded-full bg-red-700 px-6 py-3.5 text-lg font-black text-amber-50 shadow-[0_10px_24px_rgba(185,28,28,0.35)] transition hover:bg-red-800 active:scale-[0.99] disabled:cursor-wait disabled:opacity-90 sm:w-auto sm:min-w-64"
                  >
                    {celebrating ? 'Đã duyệt, cổng đang mở...' : 'Xé vé vào hội'}
                  </button>

                  <p role="status" className="sr-only">
                    {celebrating ? 'Mã vé đúng, cổng Hội Xuân đang mở.' : ''}
                  </p>
                </div>

                <aside className="relative flex items-center justify-between gap-4 border-t-2 border-dashed border-red-900/35 bg-amber-200/70 p-5 text-center sm:w-48 sm:flex-col sm:justify-center sm:border-l-2 sm:border-t-0 sm:py-9">
                  <img
                    src="/assets/stickers/lixi.webp"
                    alt=""
                    aria-hidden="true"
                    draggable={false}
                    className="h-16 w-auto sm:h-20"
                  />
                  <div>
                    <p className="text-sm font-black uppercase leading-6 tracking-[0.22em] text-red-900">
                      Hội Xuân 2027
                      <br />
                      · Ghế VIP
                    </p>
                    <p className="mt-2 text-xs font-bold uppercase tracking-widest text-red-950/60">
                      Năm Đinh Mùi
                    </p>
                  </div>
                  <div aria-hidden="true" className="login-barcode h-12 w-24 shrink-0 sm:h-24 sm:w-14" />
                </aside>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
