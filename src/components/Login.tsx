// Trang đăng nhập Tết hiện đầu tiên khi mới vào web.
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type FormEvent,
} from 'react';
import { IconRow } from './decor';

const ACCEPTED_PASSWORDS = ['2404', '24/04', '24042006'];

const CONFETTI_PIECES = [
  { x: '-132px', y: '-118px', rotate: '-140deg', delay: '0ms', color: '#f59e0b' },
  { x: '-96px', y: '-154px', rotate: '120deg', delay: '35ms', color: '#ef4444' },
  { x: '-48px', y: '-176px', rotate: '-90deg', delay: '70ms', color: '#facc15' },
  { x: '8px', y: '-188px', rotate: '160deg', delay: '20ms', color: '#fb7185' },
  { x: '58px', y: '-168px', rotate: '-150deg', delay: '55ms', color: '#f59e0b' },
  { x: '104px', y: '-140px', rotate: '95deg', delay: '90ms', color: '#ef4444' },
  { x: '138px', y: '-96px', rotate: '-115deg', delay: '45ms', color: '#facc15' },
  { x: '-142px', y: '-42px', rotate: '75deg', delay: '80ms', color: '#fb7185' },
  { x: '146px', y: '-36px', rotate: '-75deg', delay: '65ms', color: '#f59e0b' },
  { x: '-112px', y: '28px', rotate: '-170deg', delay: '105ms', color: '#ef4444' },
  { x: '118px', y: '34px', rotate: '170deg', delay: '115ms', color: '#facc15' },
  { x: '0px', y: '-132px', rotate: '210deg', delay: '125ms', color: '#fff7ed' },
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
      fail('Tài khoản này chỉ dành cho Thu Phương thôi nha', 'username');
      return;
    }

    if (!ACCEPTED_PASSWORDS.includes(password.trim())) {
      fail(
        'Chưa đúng rồi, thử lại nhẹ nhàng nha. Gợi ý: ngày sinh của Phương, viết liền 4 số',
        'password',
      );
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
    successTimerRef.current = window.setTimeout(onDone, 950);
  };

  const inputClass =
    'mt-1.5 min-h-[52px] w-full rounded-2xl border border-amber-300/40 bg-black/40 py-3 text-base text-amber-50 outline-none transition focus:border-amber-300 disabled:cursor-wait disabled:opacity-70';

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#2a0a12]/80 backdrop-blur-md">
      <div className="flex min-h-full items-center justify-center px-4 py-6">
        <form
          onSubmit={submit}
          onAnimationEnd={() => setShaking(false)}
          className={`glass-panel relative w-full max-w-sm overflow-hidden rounded-[2rem] p-6 text-center shadow-2xl sm:p-8 ${
            shaking ? 'login-shake' : ''
          }`}
        >
          {celebrating && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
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
                src="/assets/stickers/chibi-tet.png"
                alt=""
                draggable={false}
                className="login-sticker-pop absolute left-[12%] top-[18%] h-14 w-auto"
              />
              <img
                src="/assets/stickers/chibi-tet.png"
                alt=""
                draggable={false}
                className="login-sticker-pop absolute right-[12%] top-[24%] h-12 w-auto [animation-delay:120ms]"
              />
            </div>
          )}

          <img
            src="/assets/stickers/chibi-tet.png"
            alt="Chibi áo dài đỏ cầm lì xì"
            draggable={false}
            className="chibi-dance mx-auto h-28 w-auto drop-shadow-[0_10px_20px_rgba(0,0,0,.45)] sm:h-32"
          />
          <h1 className="font-display text-glow-gold mt-3 text-3xl font-bold">
            Đăng nhập Tết
          </h1>
          <p className="mt-2 text-sm leading-6 text-amber-100/85">
            Khu vực riêng dành cho Thu Phương. Đăng nhập xong là vào chơi Tết luôn.
          </p>

          <div className="mt-5 text-left">
            <label
              htmlFor="login-username"
              className="text-sm font-semibold text-amber-200"
            >
              Tên đăng nhập
            </label>
            <input
              ref={usernameRef}
              id="login-username"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              placeholder="Thu Phương"
              autoComplete="username"
              disabled={celebrating}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? 'login-error' : undefined}
              className={`${inputClass} px-4`}
            />
          </div>

          <div className="mt-4 text-left">
            <label
              htmlFor="login-password"
              className="text-sm font-semibold text-amber-200"
            >
              Mật khẩu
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
                aria-describedby={error ? 'login-password-hint login-error' : 'login-password-hint'}
                className={`${inputClass} pl-4 pr-20`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((current) => !current)}
                disabled={celebrating}
                aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                aria-pressed={showPassword}
                className="absolute right-1.5 top-1/2 mt-0.5 min-h-11 min-w-16 -translate-y-1/2 rounded-xl px-3 text-sm font-bold text-amber-200 transition hover:bg-amber-300/15 focus-visible:bg-amber-300/15 disabled:cursor-wait disabled:opacity-60"
              >
                {showPassword ? 'Ẩn' : 'Hiện'}
              </button>
            </div>
          </div>

          <p
            id="login-password-hint"
            className="mt-2 text-left text-xs leading-5 text-amber-100/60"
          >
            Gợi ý: ngày sinh của Phương, viết liền 4 số (ddmm)
          </p>

          {error && (
            <p
              id="login-error"
              role="alert"
              className="mt-3 rounded-xl bg-rose-500/25 px-3 py-2 text-sm font-semibold leading-6 text-rose-100"
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={celebrating}
            className="mt-5 min-h-[52px] w-full rounded-full bg-gradient-to-r from-red-600 to-amber-500 px-6 py-3.5 text-lg font-bold text-white shadow-lg transition active:scale-[0.99] disabled:cursor-wait disabled:opacity-90"
          >
            {celebrating ? 'Đúng rồi, vào chơi Tết thôi' : 'Vào chơi Tết'}
          </button>

          <p role="status" className="sr-only">
            {celebrating ? 'Đăng nhập đúng, đang vào trang Tết.' : ''}
          </p>

          <div className="mt-5">
            <IconRow />
          </div>
        </form>
      </div>
    </div>
  );
}
