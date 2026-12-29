// ============================================================
// FILE: src/App.tsx — TRANG CHÍNH (muốn sửa chữ/giao diện thì vào đây)
// - Tiêu đề trang chủ, đoạn giới thiệu: cảnh 'home' ở dưới.
// - Nội dung thư: cảnh 'letter'. Ảnh + caption: src/data/content.ts.
// - Đăng nhập: src/components/Login.tsx. Lì xì/sổ cái/terminal/pháo hoa:
//   src/components/widgets.tsx. Trang trí/chibi: src/components/decor.tsx.
// ============================================================
// Trang Tết dành cho Thu Phương.
// Bố cục: đăng nhập -> trang chủ -> đếm ngược -> ảnh -> pháo hoa -> thư.
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Chibi, Decor, IconRow } from './components/decor';
import { HeartIcon, Icon, TetIcon } from './components/icons';
import { Login } from './components/Login';
import { Fireworks, Ledger, Lixi, Terminal } from './components/widgets';
import { NEW_YEAR_AT, PHOTOS } from './data/content';

// Bật chế độ demo bằng ?demo=true ở cuối link (chỉ để Khuong xem trước).
const IS_DEMO = new URLSearchParams(location.search).get('demo') === 'true';
// Khóa nhớ đã đăng nhập trong phiên trình duyệt hiện tại.
const LOGIN_KEY = 'tet-login';

/** Đồng hồ chạy mỗi giây để đếm ngược. */
function useNow(stepMs = 1000): number {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), stepMs);
    return () => window.clearInterval(id);
  }, [stepMs]);
  return now;
}

// Thêm số 0 phía trước cho đồng hồ: 5 -> 05.
const pad2 = (value: number) => String(Math.max(0, value)).padStart(2, '0');

interface TimeParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

// Tách mili-giây còn lại thành ngày/giờ/phút/giây để hiển thị.
function splitDuration(ms: number): TimeParts {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor(totalSeconds / 3600) % 24,
    minutes: Math.floor(totalSeconds / 60) % 60,
    seconds: totalSeconds % 60,
  };
}

/** Mốc sinh nhật 24/04 gần nhất theo giờ Việt Nam. */
function nextBirthdayAt(now: number): number {
  const yearInVietnam = new Date(now + 7 * 3600_000).getUTCFullYear();
  // 00:00 ngày 24/04 giờ VN = 17:00 ngày 23/04 UTC.
  let target = Date.UTC(yearInVietnam, 3, 23, 17, 0, 0);
  if (target <= now) target = Date.UTC(yearInVietnam + 1, 3, 23, 17, 0, 0);
  return target;
}

// ===== Component chính: giữ toàn bộ trạng thái của trang =====
export default function App() {
  const now = useNow();
  // Cảnh đang xem: home (trang chủ) / count / photos / fire / letter.
  // Luồng một trang: pháo hoa -> phong thư -> trang chính cuộn dọc.
  const [stage, setStage] = useState<'fireworks' | 'letter' | 'main'>('fireworks');
  const [demoNewYear, setDemoNewYear] = useState(false);
  // Đã đăng nhập chưa; đọc từ sessionStorage để tải lại trang không hỏi lại.
  const [loggedIn, setLoggedIn] = useState(
    () => sessionStorage.getItem(LOGIN_KEY) === '1',
  );
  // Ảnh đang xem lớn; -1 nghĩa là đang đóng khung xem ảnh.
  const [lightboxIndex, setLightboxIndex] = useState(-1);
  // Phong thư đã mở chưa.
  const [letterOpened, setLetterOpened] = useState(false);
  // Giai đoạn tấm thiệp: bay ra -> nắp thư tự mở -> hiện lời nhắn.
  const [letterPhase, setLetterPhase] = useState<'flying' | 'opening' | 'open'>('flying');
  // Số lần bấm nút Ôm cái nào.
  const [hugCount, setHugCount] = useState(0);
  const [flyingHearts, setFlyingHearts] = useState<number[]>([]);
  // Nhạc nền đang phát hay đang tắt.
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [musicMissing, setMusicMissing] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  // Người dùng bật giảm chuyển động thì tắt hiệu ứng bay/rơi.
  const reducedMotion = useMemo(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    [],
  );

  // Pháo hoa bắn khoảng 7 giây thì tấm thiệp tự bay ra.
  useEffect(() => {
    if (!loggedIn || stage !== 'fireworks') return;
    const timer = window.setTimeout(
      () => {
        setLetterPhase('flying');
        setStage('letter');
      },
      reducedMotion ? 800 : 7000,
    );
    return () => window.clearTimeout(timer);
  }, [loggedIn, stage, reducedMotion]);

  // Thiệp bay tới nơi thì nắp phong thư tự mở, rồi lời nhắn hiện ra.
  useEffect(() => {
    if (!loggedIn || stage !== 'letter' || letterOpened) return;
    const openTimer = window.setTimeout(
      () => setLetterPhase('opening'),
      reducedMotion ? 100 : 1700,
    );
    const revealTimer = window.setTimeout(
      () => {
        setLetterPhase('open');
        setLetterOpened(true);
      },
      reducedMotion ? 300 : 3200,
    );
    return () => {
      window.clearTimeout(openTimer);
      window.clearTimeout(revealTimer);
    };
  }, [loggedIn, stage, letterOpened, reducedMotion]);

  const isNewYear = now >= NEW_YEAR_AT || demoNewYear;
  const countdown = splitDuration(NEW_YEAR_AT - now);
  const birthday = splitDuration(nextBirthdayAt(now) - now);


  // Bấm nút nhạc: đang phát thì dừng, đang dừng thì phát.
  const toggleMusic = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (musicPlaying) {
      audio.pause();
      setMusicPlaying(false);
      return;
    }
    try {
      await audio.play();
      setMusicPlaying(true);
    } catch {
      setMusicMissing(true);
    }
  }, [musicPlaying]);

  // Đăng nhập đúng: nhớ phiên + thử phát nhạc luôn.
  const handleLoginDone = () => {
    sessionStorage.setItem(LOGIN_KEY, '1');
    setLoggedIn(true);
    setStage('fireworks');
    // Bấm đăng nhập là cử chỉ người dùng nên nhạc được phép tự phát.
    audioRef.current
      ?.play()
      .then(() => setMusicPlaying(true))
      .catch(() => {});
  };

  // Bấm Ôm cái nào: tăng đếm + thả tim bay lên.
  const hug = () => {
    setHugCount((count) => count + 1);
    const id = Date.now() + Math.random();
    setFlyingHearts((hearts) => [...hearts.slice(-7), id]);
    window.setTimeout(() => {
      setFlyingHearts((hearts) => hearts.filter((heart) => heart !== id));
    }, 1200);
  };

  return (
    <div className="relative min-h-dvh text-amber-50">
      {/* Lớp trang trí Tết phủ toàn trang (đèn lồng, hoa rơi...) */}
      <Decor still={reducedMotion} />
      {/* Chưa đăng nhập thì hiện trang đăng nhập phủ lên trên */}
      {!loggedIn && <Login onDone={handleLoginDone} />}

      {/* Nhạc nền: file Khuong tự bỏ vào public/assets/audio/music.mp3 */}
      <audio
        ref={audioRef}
        src="/assets/audio/music.mp3"
        loop
        preload="none"
        onError={() => setMusicMissing(true)}
        onPause={() => setMusicPlaying(false)}
      />

      {/* Thanh trên cùng: tên trang + nút bật/tắt nhạc */}
      <header className="relative z-20 flex items-center justify-between px-4 pt-4 sm:px-8">
        <p className="flex items-center gap-2 font-bold text-amber-200">
          <TetIcon name="lantern" className="h-10 w-10" />
          Tết này có Thu Phương
        </p>
        <button
          onClick={toggleMusic}
          className="flex items-center gap-2 rounded-full border border-amber-300/50 bg-red-800/70 px-4 py-2 text-sm font-semibold"
        >
          <Icon name={musicPlaying ? 'pause' : 'music'} className="h-5 w-5" />
          {musicPlaying ? 'Tắt nhạc' : 'Bật nhạc nền'}
        </button>
      </header>
      {musicMissing && (
        <p className="relative z-20 px-4 text-right text-xs text-amber-200/70">
          Nhạc đang được chuẩn bị, xem Tết chay trước nha
        </p>
      )}

      {/* Thanh demo, chỉ hiện khi link có ?demo=true */}
      {IS_DEMO && (
        <div className="relative z-20 mx-4 mt-3 flex flex-wrap items-center gap-2 rounded-2xl bg-black/50 p-3 text-sm sm:mx-8">
          <b>Demo:</b>
          <button
            className="rounded-full bg-red-700 px-3 py-1"
            onClick={() => setDemoNewYear((value) => !value)}
          >
            {demoNewYear ? 'Về trước giao thừa' : 'Bật trạng thái giao thừa'}
          </button>
        </div>
      )}

      {/* ===== Màn 1 sau đăng nhập: bắn pháo hoa chào năm mới ===== */}
      {loggedIn && stage === 'fireworks' && (
        <section className="relative z-20 mx-auto w-full max-w-4xl px-4 pb-16 pt-6 sm:px-8">
          <div className="relative overflow-hidden rounded-[2rem]">
            <div className="relative min-h-[72dvh] bg-gradient-to-b from-[#1a0510] via-red-950 to-[#2a0a12]">
              <Fireworks auto still={reducedMotion} />
              <div className="pointer-events-none relative z-10 px-4 pt-14 text-center">
                <IconRow />
                <h2 className="font-display text-glow-gold mt-5 text-4xl font-bold sm:text-6xl">
                  Chúc mừng năm mới, Thu Phương!
                </h2>
                <p className="mx-auto mt-4 max-w-md text-amber-100/90">
                  Pháo hoa này bắn riêng cho Phương đó. Chạm vào bầu trời để bắn thêm, chờ một chút sẽ có tấm thiệp bay ra nè.
                </p>
              </div>
              <div className="absolute inset-x-0 bottom-6 z-10 text-center">
                <button
                  onClick={() => {
                    setLetterPhase('flying');
                    setStage('letter');
                  }}
                  className="rounded-full bg-gradient-to-r from-red-600 to-amber-500 px-8 py-3.5 font-bold text-white shadow-lg"
                >
                  Xem tấm thiệp bay ra nè
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ===== Màn 2: tấm thiệp bay ra, phong thư tự mở, hiện lời nhắn ===== */}
      {loggedIn && stage === 'letter' && (
        <section className="relative z-20 mx-auto w-full max-w-4xl px-4 pb-16 pt-10 text-center sm:px-8">
          <IconRow />
          <h2 className="font-display mt-6 text-3xl font-bold sm:text-5xl">
            {letterOpened ? 'Lời nhắn gửi Phương' : 'Có một tấm thiệp bay tới nè'}
          </h2>
          {!letterOpened ? (
            <button
              onClick={() => {
                setLetterPhase('open');
                setLetterOpened(true);
              }}
              aria-label="Mở phong thư ngay"
              className="group mx-auto mt-12 block"
            >
              <span className="tet-envelope" data-phase={letterPhase}>
                <span className="tet-envelope-paper">Gửi Phương…</span>
                <span className="tet-envelope-body">
                  <span className="flex h-20 w-20 items-center justify-center rounded-full bg-amber-400 text-4xl font-bold text-red-800 shadow-lg">
                    福
                  </span>
                </span>
                <span className="tet-envelope-flap" />
              </span>
              <span className="mt-6 block font-semibold text-amber-200">
                {letterPhase === 'flying'
                  ? 'Thiệp đang bay tới, chờ xíu nè Phương'
                  : 'Phong thư đang tự mở ra đó'}
              </span>
            </button>
          ) : (
            <>
              {/* LỜI NHẮN CHÍNH THỨC: Khuong viết sau, sửa nội dung trong thẻ article này. */}
              <article className="polaroid-paper tet-letter-reveal mx-auto mt-8 max-w-xl rounded-2xl p-6 text-left leading-relaxed shadow-2xl sm:p-8">
                <p className="font-bold">Gửi Phương,</p>
                <p className="mt-3">
                  Chúc mừng năm mới 2027! Đây là bức thư tớ viết tạm, nội dung chính thức
                  tớ sẽ nghĩ kỹ rồi sửa sau. Trước mắt cứ chúc Phương một năm thật vui,
                  thật khoẻ, học kế toán nhẹ nhàng và nhận lì xì mỏi tay.
                </p>
                <p className="mt-3">
                  Cảm ơn Phương vì đã mở tới đây. Còn nhiều thứ hay ho ở phía sau nữa,
                  bấm tiếp để xem nhé.
                </p>
                <p className="mt-4 text-right font-semibold">— người bạn hay trêu Phương</p>
              </article>
              <button
                onClick={() => setStage('main')}
                className="mt-8 rounded-full bg-gradient-to-r from-red-600 to-amber-500 px-8 py-3.5 font-bold text-white shadow-lg"
              >
                Vào trang chính nè
              </button>
            </>
          )}
        </section>
      )}

      {loggedIn && stage === 'main' && (
      <main className="relative z-20 mx-auto w-full max-w-4xl px-4 pb-24 pt-8 sm:px-8">
        {/* ===== Cảnh 1: Trang chủ ===== */}
        {stage === 'main' && (
          <section className="text-center">
            <IconRow />
            <h1 className="font-display text-glow-gold mt-6 text-4xl font-bold leading-tight sm:text-6xl">
              Gửi Thu Phương
              <br />
              <span className="text-amber-300">cô kế toán có một chút đặc biệt</span>
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-amber-100/90 sm:text-lg">
              Tết này tớ gói ghém một góc nhỏ online: có bánh chưng, đèn lồng, pháo hoa,
              sổ cái năm mới và một bao lì xì lời chúc. Không cần đáp lại gì đâu, Phương
              cứ bấm chơi cho vui là được rồi.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <button
                onClick={() => document.getElementById('dem-nguoc')?.scrollIntoView({ behavior: 'smooth' })}
                className="flex items-center gap-2 rounded-full bg-gradient-to-r from-red-600 to-amber-500 px-7 py-3.5 font-bold text-white shadow-lg"
              >
                <Icon name="clock" />
                Xem đếm ngược
              </button>
              <button
                onClick={() => document.getElementById('phao-hoa')?.scrollIntoView({ behavior: 'smooth' })}
                className="flex items-center gap-2 rounded-full border border-amber-300/60 bg-red-900/60 px-7 py-3.5 font-bold"
              >
                <Icon name="sparkle" />
                Bắn pháo hoa luôn
              </button>
            </div>
            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              <Ledger />
              <Terminal still={reducedMotion} />
            </div>
            <div className="mt-5">
              <Lixi />
            </div>
          </section>
        )}

        {/* ===== Cảnh 2: Đếm ngược giao thừa + sinh nhật 24/04 ===== */}
        {stage === 'main' && (
          <section id="dem-nguoc" className="mt-16 scroll-mt-6 text-center">
            <IconRow />
            <h2 className="font-display mt-6 text-3xl font-bold sm:text-5xl">
              {isNewYear ? 'Chúc mừng năm mới 2027!' : 'Đếm ngược tới giao thừa'}
            </h2>
            <p className="mt-3 text-amber-100/85">00:00 · 01/01/2027 · giờ Việt Nam</p>

            {!isNewYear && (
              <div className="mx-auto mt-8 grid max-w-lg grid-cols-4 gap-2 sm:gap-3">
                {(
                  [
                    [countdown.days, 'ngày'],
                    [countdown.hours, 'giờ'],
                    [countdown.minutes, 'phút'],
                    [countdown.seconds, 'giây'],
                  ] as [number, string][]
                ).map(([value, label]) => (
                  <div key={label} className="glass-panel rounded-2xl py-4">
                    <p className="text-3xl font-extrabold tabular-nums text-amber-300 sm:text-4xl">
                      {pad2(value)}
                    </p>
                    <p className="mt-1 text-xs uppercase tracking-wider text-amber-100/70">
                      {label}
                    </p>
                  </div>
                ))}
              </div>
            )}

            <div className="glass-panel mx-auto mt-8 max-w-lg rounded-3xl p-5">
              <p className="flex flex-wrap items-center justify-center gap-2 text-lg font-bold text-rose-200">
                <Icon name="cake" className="h-6 w-6 text-rose-300" />
                Còn {birthday.days} ngày {pad2(birthday.hours)}:{pad2(birthday.minutes)}:
                {pad2(birthday.seconds)} nữa là sinh nhật Phương (24/04)
              </p>
              <p className="mt-1 text-sm text-amber-100/80">
                Tớ nhớ ngày này kỹ lắm, yên tâm.
              </p>
            </div>

            <div className="mx-auto mt-5 max-w-lg">
              <Lixi />
            </div>
          </section>
        )}

        {/* ===== Cảnh 3: Ảnh xinh (4 ảnh thật, bấm để xem lớn) ===== */}
        {stage === 'main' && (
          <section className="mt-16 text-center">
            <h2 className="font-display flex items-center justify-center gap-3 text-3xl font-bold sm:text-5xl">
              <Icon name="image" className="h-9 w-9 text-amber-300" />
              Ảnh xinh của Phương
            </h2>
            <p className="mt-3 text-amber-100/85">
              Bốn tấm tớ thích nhất. Bấm vào ảnh để xem lớn nè.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6">
              {PHOTOS.map((photo, index) => (
                <button
                  key={photo.src}
                  onClick={() => setLightboxIndex(index)}
                  className="polaroid-paper rounded-lg p-2.5 pb-3 text-left shadow-2xl transition hover:scale-[1.03]"
                  style={{ transform: `rotate(${photo.tilt}deg)` }}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className="aspect-[3/4] w-full rounded object-cover"
                  />
                  <span className="mt-2 flex items-center justify-center gap-1.5 text-center text-[13px] font-medium leading-snug sm:text-sm">
                    <TetIcon name="dao" className="h-7 w-7" />
                    {photo.caption}
                  </span>
                </button>
              ))}
            </div>
          </section>
        )}

        {/* ===== Cảnh 4: Pháo hoa (chạm vào trời để bắn) ===== */}
        {stage === 'main' && (
          <section id="phao-hoa" className="relative mt-16 scroll-mt-6 -mx-4 overflow-hidden text-center sm:mx-0 sm:rounded-[2rem]">
            <div className="relative min-h-[70dvh] bg-gradient-to-b from-[#1a0510] via-red-950 to-[#2a0a12]">
              <Fireworks auto={isNewYear} still={reducedMotion} />
              <div className="pointer-events-none relative z-10 px-4 pt-14">
                <IconRow />
                <h2 className="font-display text-glow-gold mt-5 text-4xl font-bold sm:text-6xl">
                  {isNewYear ? 'Chúc mừng năm mới, Thu Phương!' : 'Bầu trời pháo hoa'}
                </h2>
                <p className="mx-auto mt-4 max-w-md text-amber-100/90">
                  Chạm vào bầu trời để bắn pháo hoa.{' '}
                  {isNewYear
                    ? 'Năm mới rồi, chúc Phương một năm thật rực rỡ!'
                    : 'Giao thừa pháo sẽ tự nổ, giờ tập bắn trước nè.'}
                </p>
              </div>
            </div>
            <div className="mx-auto mt-5 max-w-lg px-4 sm:px-0">
              <Lixi />
            </div>
          </section>
        )}

        {/* ===== Cảnh 5: Phong thư + nút Ôm cái nào ===== */}
        {stage === 'main' && (
          <section className="mt-16 text-center">
            <h2 className="font-display flex items-center justify-center gap-3 text-3xl font-bold sm:text-5xl">
              <Icon name="mail" className="h-9 w-9 text-amber-300" />
              Một phong thư nhỏ
            </h2>

            {!letterOpened ? (
              <button
                onClick={() => setLetterOpened(true)}
                aria-label="Mở phong thư"
                className="group mx-auto mt-10 block"
              >
                <span className="relative flex h-52 w-80 max-w-[85vw] items-center justify-center rounded-2xl border-2 border-amber-300/70 bg-gradient-to-br from-red-700 to-red-900 shadow-2xl transition group-hover:scale-[1.03]">
                  <span className="flex h-20 w-20 items-center justify-center rounded-full bg-amber-400 text-4xl font-bold text-red-800 shadow-lg">
                    福
                  </span>
                </span>
                <span className="mt-4 block font-semibold text-amber-200">
                  Bấm để mở thư nè Phương
                </span>
              </button>
            ) : (
              <article className="polaroid-paper mx-auto mt-8 max-w-xl rounded-2xl p-6 text-left leading-relaxed shadow-2xl sm:p-8">
                <p className="font-bold">Gửi Phương,</p>
                <p className="mt-3">
                  Năm mới tới rồi. Tớ không giỏi nói mấy câu sến súa, nên tớ code hẳn một
                  cái web Tết này thay lời chúc — dân marketing kiêm lập trình nó vậy đó.
                </p>
                <p className="mt-3">
                  Chúc Phương năm 2027 học kế toán thật nhẹ nhàng, sổ cái cuộc đời lúc nào
                  cũng dư niềm vui, nhận lì xì mỏi tay và cười nhiều hơn chu môi. Cảm ơn
                  Phương vì đã là một người bạn rất đặc biệt trong năm qua.
                </p>
                <p className="mt-3">
                  Không cần đáp lại gì đâu. Phương vui là tớ vui rồi. Chúc mừng năm mới!
                </p>
                <p className="mt-4 text-right font-semibold">— người bạn hay trêu Phương</p>
              </article>
            )}

            <div className="relative mt-10 inline-block">
              {flyingHearts.map((id, i) => (
                <span
                  key={id}
                  className="tet-heart-pop pointer-events-none absolute -top-2"
                  style={{ left: `${18 + i * 9}%` }}
                >
                  <HeartIcon />
                </span>
              ))}
              <button
                onClick={hug}
                className="flex items-center gap-2.5 rounded-full bg-gradient-to-r from-rose-500 to-red-600 px-8 py-4 text-lg font-bold text-white shadow-xl"
              >
                <Icon name="heart" className="h-6 w-6" />
                Ôm cái nào
              </button>
              {hugCount > 0 && (
                <p className="mt-3 font-semibold text-rose-200">
                  Đã ôm online {hugCount} lần. Ôm thật thì để dành dịp khác nha
                </p>
              )}
            </div>
          </section>
        )}
      </main>
      )}

      {/* Chibi áo dài góc phải, bấm vào là nói chuyện */}
      <Chibi />


      {/* Khung xem ảnh lớn, bấm ra ngoài hoặc nút Đóng để tắt */}
      {lightboxIndex >= 0 && (
        <div
          role="dialog"
          aria-modal
          onClick={() => setLightboxIndex(-1)}
          className="fixed inset-0 z-40 flex items-center justify-center bg-black/85 p-4"
        >
          <figure
            onClick={(event) => event.stopPropagation()}
            className="polaroid-paper max-h-full w-full max-w-md overflow-auto rounded-xl p-3 pb-4"
          >
            <img
              src={PHOTOS[lightboxIndex].src}
              alt={PHOTOS[lightboxIndex].alt}
              className="max-h-[68dvh] w-full rounded bg-black/5 object-contain"
            />
            <figcaption className="mt-3 text-center">
              <p className="font-semibold">{PHOTOS[lightboxIndex].caption}</p>
              <p className="mt-1 text-sm text-stone-600">{PHOTOS[lightboxIndex].note}</p>
            </figcaption>
            <div className="mt-3 flex justify-between">
              <button
                className="rounded-full bg-red-700 px-4 py-2 text-sm font-bold text-white"
                onClick={() =>
                  setLightboxIndex((lightboxIndex + PHOTOS.length - 1) % PHOTOS.length)
                }
              >
                ← Trước
              </button>
              <button
                className="rounded-full bg-stone-700 px-4 py-2 text-sm font-bold text-white"
                onClick={() => setLightboxIndex(-1)}
              >
                Đóng
              </button>
              <button
                className="rounded-full bg-red-700 px-4 py-2 text-sm font-bold text-white"
                onClick={() => setLightboxIndex((lightboxIndex + 1) % PHOTOS.length)}
              >
                Sau →
              </button>
            </div>
          </figure>
        </div>
      )}
    </div>
  );
}
