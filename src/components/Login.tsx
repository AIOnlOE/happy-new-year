// Trang đăng nhập Tết hiện đầu tiên khi mới vào web.
import { useState, type FormEvent } from 'react';
import { IconRow } from './decor';

const ACCEPTED_PASSWORDS = ['2404', '24/04', '24042006'];

export function Login({ onDone }: { onDone: () => void }) {
  const [username, setUsername] = useState('Thu Phương');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const name = username.trim().toLowerCase();
    if (!name.includes('phương') && !name.includes('phuong')) {
      setError('Tài khoản này chỉ dành cho Thu Phương thôi nha');
      return;
    }
    if (!ACCEPTED_PASSWORDS.includes(password.trim())) {
      setError('Sai mật khẩu rồi. Gợi ý: ngày sinh của Phương, viết liền 4 số');
      return;
    }
    onDone();
  };

  const inputClass =
    'mt-1.5 w-full rounded-2xl border border-amber-300/40 bg-black/40 px-4 py-3 text-base text-amber-50 outline-none focus:border-amber-300';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#2a0a12]/80 p-4 backdrop-blur-md">
      <form
        onSubmit={submit}
        className="glass-panel w-full max-w-sm rounded-[2rem] p-6 text-center shadow-2xl sm:p-8"
      >
        <img
          src="/assets/stickers/chibi-tet.png"
          alt="Chibi áo dài đỏ cầm lì xì"
          draggable={false}
          className="chibi-dance mx-auto h-32 w-auto drop-shadow-[0_10px_20px_rgba(0,0,0,.45)]"
        />
        <h1 className="font-display text-glow-gold mt-3 text-3xl font-bold">Đăng nhập Tết</h1>
        <p className="mt-2 text-sm text-amber-100/85">
          Khu vực riêng dành cho Thu Phương. Đăng nhập xong là vào chơi Tết luôn.
        </p>

        <label className="mt-5 block text-left text-sm font-semibold text-amber-200">
          Tên đăng nhập
          <input
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            placeholder="Thu Phương"
            autoComplete="username"
            className={inputClass}
          />
        </label>

        <label className="mt-4 block text-left text-sm font-semibold text-amber-200">
          Mật khẩu
          <input
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            type="password"
            inputMode="numeric"
            placeholder="••••"
            autoComplete="current-password"
            className={inputClass}
          />
        </label>
        <p className="mt-2 text-left text-xs text-amber-100/60">
          Gợi ý: ngày sinh của Phương, viết liền 4 số (ddmm)
        </p>

        {error && (
          <p className="mt-3 rounded-xl bg-rose-500/25 px-3 py-2 text-sm font-semibold text-rose-100">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="mt-5 w-full rounded-full bg-gradient-to-r from-red-600 to-amber-500 px-6 py-3.5 text-lg font-bold text-white shadow-lg"
        >
          Vào chơi Tết
        </button>

        <div className="mt-5">
          <IconRow />
        </div>
      </form>
    </div>
  );
}
