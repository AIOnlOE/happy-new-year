// ============================================================
// FILE: src/App.tsx — TRANG CHÍNH (muốn sửa chữ/giao diện thì vào đây)
// - Tiêu đề trang chủ, đoạn giới thiệu: cảnh 'home' ở dưới.
// - Nội dung thư: cảnh 'letter'. Ảnh + caption: src/data/content.ts.
// - Đăng nhập: src/components/Login.tsx. Lì xì/sổ cái/terminal/pháo hoa:
//   src/components/widgets.tsx. Trang trí/chibi: src/components/decor.tsx.
// ============================================================
// Trang Tết dành cho Thu Phương.
// Bố cục: cổng xuân (index.html) -> album ảnh của Phương -> trang chính cuộn dọc.
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Chibi, Decor, IconRow } from './components/decor';
import { Icon, TetIcon } from './components/icons';
import { Fireworks } from './components/widgets';
import { PHOTOS } from './data/content';

// ===== Component chính: giữ toàn bộ trạng thái của trang =====
export default function App() {
  // Cảnh đang xem: home (trang chủ) / count / photos / fire / letter.
  // Luồng một trang: pháo hoa -> phong thư -> trang chính cuộn dọc.
  const [stage, setStage] = useState<'fireworks' | 'letter' | 'main'>('main');
  // Không còn màn nhập PIN: mở cổng xuân là vào thẳng album của Phương.
  const [loggedIn] = useState(true);
  // Ảnh đang xem lớn; -1 nghĩa là đang đóng khung xem ảnh.
  const [lightboxIndex, setLightboxIndex] = useState(-1);
  // Phong thư đã mở chưa.
  const [letterOpened, setLetterOpened] = useState(false);
  // Giai đoạn tấm thiệp: bay ra -> nắp thư tự mở -> hiện lời nhắn.
  const [letterPhase, setLetterPhase] = useState<'flying' | 'opening' | 'open'>('flying');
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

  return (
    <div className="relative min-h-dvh text-amber-50">
      {/* Lớp trang trí Tết phủ toàn trang (đèn lồng, hoa rơi...) */}
      <Decor still={reducedMotion} />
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
        <p className="relative z-20 mx-4 mt-2 w-fit rounded-full bg-black/45 px-3 py-1 text-xs text-amber-200/90 sm:mx-8 sm:ml-auto">
          Nhạc đang được chuẩn bị, xem Tết chay trước nha
        </p>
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
              {/* Lời nhắn chúc Tết: giọng Gen Z, meme kế toán + marketing + vibe code. */}
              <article className="polaroid-paper tet-letter-reveal mx-auto mt-8 max-w-xl rounded-2xl p-6 text-left leading-relaxed shadow-2xl sm:p-8">
                <p className="font-bold">Gửi Phương,</p>
                <p className="mt-3">
                  Chúc mừng năm mới 2027! Tớ định lì xì Phương một bao thật dày, nhưng
                  kiểm tra lại sổ cái thì tài khoản “tình cảm” đang dư, còn tài khoản
                  “tiền mặt” thì… đang chờ kiểm toán. Nên tớ vibe code hẳn cái web này
                  thay lì xì, prompt một câu, bug mười chỗ, deploy lên là chúc luôn.
                  Lãi ròng là nụ cười của Phương, không khấu hao được đâu.
                </p>
                <p className="mt-3">
                  Năm mới chúc Phương: bảng cân đối cuộc đời lúc nào cũng cân, nợ buồn
                  thì xoá sổ, có vui thì ghi tăng không giới hạn. Deadline báo cáo thì
                  né Phương ra, Excel đừng tự nhảy số, thầy cô chấm bài thì tay mềm
                  như bún. Reach của Phương trong tim mọi người thì viral organic,
                  không cần chạy ads, KPI xinh đẹp vượt target mỗi ngày.
                </p>
                <p className="mt-3">
                  Còn lì xì thì yên tâm, tớ đã chuyển khoản bằng niềm tin rồi, Phương
                  cứ kiểm tra số dư trong mơ là thấy. Bịp chút thôi, chứ chúc thật nè:
                  2027 của Phương phải rực rỡ, khoẻ, vui và cười nhiều hơn chu môi.
                  Cảm ơn Phương đã đập cổng, xem hết album và mở tới tấm thiệp này.
                </p>
                <p className="mt-4 text-right font-semibold">— người bạn hay trêu Phương</p>
              </article>
              <button
                onClick={() => {
                  setStage('main');
                  window.scrollTo({ top: 0, behavior: 'auto' });
                }}
                className="mt-8 rounded-full bg-gradient-to-r from-red-600 to-amber-500 px-8 py-3.5 font-bold text-white shadow-lg"
              >
                Xem lại album của Phương nè
              </button>
            </>
          )}
        </section>
      )}

      {loggedIn && stage === 'main' && (
      <main className="relative z-20 mx-auto w-full max-w-4xl px-4 pb-24 pt-8 sm:px-8">
        {/* ===== Cảnh 1: Album ảnh của Phương (4 ảnh thật, cổng mở là từng tấm đập vào, bấm để xem lớn) ===== */}
        {stage === 'main' && (
          <section id="album-phuong" className="mt-4 text-center">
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
            {/* Nút chuyển tiếp: xem xong album thì sang thiệp chúc mừng năm mới */}
            <button
              onClick={() => {
                setLetterPhase('flying');
                setLetterOpened(false);
                setStage('letter');
                window.scrollTo({ top: 0, behavior: 'auto' });
              }}
              className="mt-12 rounded-full bg-gradient-to-r from-red-600 to-amber-500 px-9 py-4 text-lg font-bold text-white shadow-xl transition hover:scale-[1.03]"
            >
              Xem thiệp chúc mừng năm mới nè →
            </button>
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
