// ============================================================
// FILE: src/components/Login.tsx — TRANG ĐĂNG NHẬP TẾT (bộ gõ số PIN)
// - Chỉ nhập mật khẩu 4 số bằng bàn phím số trên màn hình, không gõ chữ.
// - Đổi mật khẩu: dòng ACCEPTED_PASSWORDS. Đổi chữ/gợi ý: phần JSX ở dưới.
// - Nhập đủ 4 số tự kiểm tra; đúng gọi onDone() (App.tsx nhớ phiên + phát nhạc).
// ============================================================
// Trang đăng nhập Tết hiện đầu tiên khi mới vào web.
import { useEffect, useState } from 'react';
import { IconRow } from './decor';

// Mật khẩu chấp nhận: 01 01 2027, ngày đầu năm mới. Đổi mật khẩu thì sửa dòng này.
const ACCEPTED_PASSWORDS = ['01012027'];

// Các phím của bộ gõ số: 1-9, trống, 0, xoá.
// Nhóm ô mật khẩu: ngày (2 số) / tháng (2 số) / năm (4 số).
const PIN_GROUPS = [[0, 1], [2, 3], [4, 5, 6, 7]];

const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', 'del'];

// Trang đăng nhập phủ toàn màn hình; nhập đúng PIN thì gọi onDone() để vào trang.
export function Login({ onDone }: { onDone: () => void }) {
  // Các số PIN đang nhập (tối đa 8 số).
  const [pin, setPin] = useState('');
  // Câu báo lỗi khi sai mật khẩu; rỗng là không lỗi.
  const [error, setError] = useState('');
  // Rung thẻ đăng nhập khi nhập sai.
  const [shaking, setShaking] = useState(false);

  // Bấm một phím số: thêm số, đủ 8 số thì tự kiểm tra luôn.
  const pressKey = (key: string) => {
    setError('');
    if (key === 'del') {
      setPin((value) => value.slice(0, -1));
      return;
    }
    if (pin.length >= 8) return;
    const nextPin = pin + key;
    setPin(nextPin);
    if (nextPin.length === 8) {
      if (ACCEPTED_PASSWORDS.includes(nextPin)) {
        onDone();
      } else {
        // Sai: rung nhẹ, báo lỗi, xoá PIN để nhập lại.
        setShaking(true);
        setError('Sai mật khẩu rồi. Gợi ý: ngày đầu năm mới nè');
        window.setTimeout(() => {
          setPin('');
          setShaking(false);
        }, 450);
      }
    }
  };

  // Gõ bàn phím thật cũng dùng được: số 0-9 và Backspace xoá.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (/^[0-9]$/.test(event.key)) pressKey(event.key);
      if (event.key === 'Backspace') pressKey('del');
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#2a0a12]/80 p-4 backdrop-blur-md">
      <div
        className={`glass-panel w-full max-w-sm rounded-[2rem] p-6 text-center shadow-2xl sm:p-8 ${
          shaking ? 'tet-wiggle' : ''
        }`}
      >
        {/* Chibi áo dài nhảy ở đầu thẻ đăng nhập */}
        <img
          src="/assets/stickers/chibi-tet.png"
          alt="Chibi áo dài đỏ cầm lì xì"
          draggable={false}
          className="chibi-dance mx-auto h-32 w-auto drop-shadow-[0_10px_20px_rgba(0,0,0,.45)]"
        />
        <h1 className="font-display text-glow-gold mt-3 text-3xl font-bold">Đăng nhập Tết</h1>
        <p className="mt-2 text-sm text-amber-100/85">
          Khu vực riêng dành cho Thu Phương. Nhập mật khẩu 8 số là vào chơi Tết luôn.
        </p>

        {/* Ô mật khẩu tách nhóm ngày tháng năm: 01 01 2027, chưa nhập hiện dấu – */}
        <div
          className="mt-6 flex items-center justify-center gap-2"
          aria-label="Mật khẩu 8 số, dạng ngày tháng năm"
        >
          {PIN_GROUPS.map((group, groupIndex) => (
            <span key={groupIndex} className="flex items-center gap-2">
              {groupIndex > 0 && <span className="text-xl font-bold text-amber-300/60">/</span>}
              <span className="flex gap-1.5">
                {group.map((index) => (
                  <span
                    key={index}
                    className={`flex h-11 w-8 items-center justify-center rounded-xl border-2 text-lg font-bold transition ${
                      index < pin.length
                        ? 'border-amber-300 bg-amber-300/20 text-amber-100'
                        : 'border-amber-300/40 bg-black/30 text-amber-100/35'
                    }`}
                  >
                    {index < pin.length ? pin[index] : '–'}
                  </span>
                ))}
              </span>
            </span>
          ))}
        </div>
        <p className="mt-2 text-xs text-amber-100/60">
          Gợi ý: ngày đầu năm mới, nhập theo dạng ngày tháng năm
        </p>

        {/* Báo lỗi đỏ khi nhập sai */}
        {error && (
          <p className="mt-3 rounded-xl bg-rose-500/25 px-3 py-2 text-sm font-semibold text-rose-100">
            {error}
          </p>
        )}

        {/* Bộ gõ số: 1-9, 0 và nút xoá, bấm đủ 8 số tự vào */}
        <div className="mx-auto mt-5 grid max-w-[240px] grid-cols-3 gap-2.5">
          {KEYS.map((key, index) =>
            key === '' ? (
              <span key={index} />
            ) : (
              <button
                key={index}
                type="button"
                onClick={() => pressKey(key)}
                aria-label={key === 'del' ? 'Xoá số vừa nhập' : `Số ${key}`}
                className="flex h-14 items-center justify-center rounded-2xl border border-amber-300/40 bg-black/40 text-2xl font-bold text-amber-50 transition hover:border-amber-300 hover:bg-red-800/60 active:scale-95"
              >
                {key === 'del' ? '⌫' : key}
              </button>
            ),
          )}
        </div>

        <div className="mt-5">
          <IconRow />
        </div>
      </div>
    </div>
  );
}
