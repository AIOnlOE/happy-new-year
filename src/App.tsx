// ============================================================
// FILE: src/App.tsx — TRANG CHÍNH (muốn sửa chữ/giao diện thì vào đây)
// - Tiêu đề trang chủ, đoạn giới thiệu: cảnh 'home' ở dưới.
// - Nội dung thư: cảnh 'letter'. Ảnh + caption: src/data/content.ts.
// - Đăng nhập: src/components/Login.tsx. Lì xì/sổ cái/terminal/pháo hoa:
//   src/components/widgets.tsx. Trang trí/chibi: src/components/decor.tsx.
// ============================================================
// Trang Tết dành cho Puw.
// Bố cục: cổng xuân (index.html) -> album ảnh của Puw -> trang chính cuộn dọc.
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { MONEY_IMAGES } from './data/moneyImages';
import { Chibi, Decor, IconRow } from './components/decor';
import { Icon, TetIcon } from './components/icons';
import { Fireworks } from './components/widgets';
import { PHOTOS } from './data/content';

// ===== Component chính: giữ toàn bộ trạng thái của trang =====
export default function App() {
  // Cảnh đang xem: home (trang chủ) / count / photos / fire / letter.
  // Luồng một trang: pháo hoa -> phong thư -> trang chính cuộn dọc.
  const [stage, setStage] = useState<'fireworks' | 'letter' | 'main' | 'lixi'>('main');
  // Không còn màn nhập PIN: mở cổng xuân là vào thẳng album của Puw.
  const [loggedIn] = useState(true);
  // Ảnh đang xem lớn; -1 nghĩa là đang đóng khung xem ảnh.
  const [lightboxIndex, setLightboxIndex] = useState(-1);
  // Phong thư đã mở chưa.
  const [letterOpened, setLetterOpened] = useState(false);
  // Giai đoạn tấm thiệp: bay ra -> nắp thư tự mở -> hiện lời nhắn.
  const [letterPhase, setLetterPhase] = useState<'flying' | 'opening' | 'open'>('flying');
  // Rút phong bao lì xì: hiện hết mệnh giá -> đóng/xáo trộn -> Puw chọn 1 bao.
  const [lixiAmounts, setLixiAmounts] = useState<number[]>([10, 20, 50, 100, 200]);
  const [lixiPhase, setLixiPhase] = useState<'flying' | 'insert' | 'shuffle' | 'closed' | 'picked'>('flying');
  const [lixiPicked, setLixiPicked] = useState(-1);
  const [lixiPopup, setLixiPopup] = useState(false);
  const [lixiPlays, setLixiPlays] = useState(0);
  const [lixiRound, setLixiRound] = useState(0);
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



  // Vào trang rút lì xì: tờ tiền bay quanh -> chui vào từng phong bao ->
  // xáo trộn cực nhanh không nhìn kịp -> cô nương chọn 1 bao.
  useEffect(() => {
    if (stage !== 'lixi') return;
    setLixiPhase('flying');
    setLixiPicked(-1);
    setLixiPopup(false);
    setLixiAmounts([10, 20, 50, 100, 200]);
    const step = reducedMotion ? 350 : 1;
    const timers = [
      window.setTimeout(() => setLixiPhase('insert'), 2400 * step),
      window.setTimeout(() => {
        setLixiAmounts((amounts) => [...amounts].sort(() => Math.random() - 0.5));
        setLixiPhase('shuffle');
      }, 4100 * step),
      window.setTimeout(() => setLixiPhase('closed'), 5800 * step),
    ];
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [stage, lixiRound, reducedMotion]);
  useEffect(() => {
    if (lixiPhase !== 'picked') return;
    const timer = window.setTimeout(() => setLixiPopup(true), reducedMotion ? 200 : 1100);
    return () => window.clearTimeout(timer);
  }, [lixiPhase, reducedMotion]);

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
          Tết này có Puw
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
                  Chúc mừng năm mới, Puw!
                </h2>
                <p className="mx-auto mt-4 max-w-md text-amber-100/90">
                  Pháo hoa này bắn riêng cho Puw đó. Chạm vào bầu trời để bắn thêm, chờ một chút sẽ có tấm thiệp bay ra nè.
                </p>
              </div>
              <div className="absolute inset-x-0 bottom-6 z-10 text-center">
                <button
                  onClick={() => {
                    setLetterPhase('flying');
                    setStage('letter');
                  }}
                  className="btn-tet rounded-xl bg-amber-400 px-8 py-3.5 font-extrabold text-[#57101a]"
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
              <article className="letter-paper tet-letter-reveal relative mx-auto mt-8 max-w-xl rounded-md p-6 pt-8 text-left shadow-2xl sm:p-9">
                <span className="tape" aria-hidden="true" />
                <div className="text-[17px] font-medium leading-8 sm:text-lg sm:leading-9">
                  <p className="font-hand text-4xl font-bold">Gửi Phương,</p>
                  <p className="mt-2">Ê, chúc mừng năm mới 2027 nha.</p>
                  <p className="mt-2">
                    Tui tính lì xì tiền mặt cho sang, mà mở sổ cái ra kiểm tra thì
                    thấy: tài khoản tình cảm dư dả, tài khoản tiền mặt đang… âm nhẹ,
                    chờ kiểm toán xác nhận.
                  </p>
                  <p className="mt-2">
                    Thôi thì toai chơi hệ khác: không lì xì tiền mặt, toai lì xì
                    nguyên cái web này. Bao lì xì của người ta mở ra có tiền, bao của
                    toai mở ra có cổng xuân, album với thiệp —
                    combo này thị trường chưa ai bán đâu. Tạm định giá 500k, cô nương
                    ghi nhận doanh thu hộ toai, lãi lỗ tính sau nha.
                  </p>
                  <p className="mt-2">Chúc cô nương năm mới nè:</p>
                  <p>— Học kế toán thì đầu óc lúc nào cũng tỉnh như vừa cân xong sổ: chứng từ tự xếp ngay ngắn, hoá đơn không thất lạc, số liệu vào sổ cái là khớp ngay từ lần đầu, bảng cân đối luôn cân, nợ buồn xoá sổ, niềm vui ghi Có không giới hạn, còn tiền lì xì với lương thưởng sau này cứ thế mà tăng, không khấu hao nổi.</p>
                  <p>— Chuyện học hành thì môn nào cũng qua nhẹ như lật trang vở: bài tập nhóm gặp toàn đồng đội có tâm, thuyết trình nói câu nào thầy cô gật câu đó, điểm số đẹp đều, deadline báo cáo tự né xa, Excel với phần mềm kế toán chạy ngoan không tự nhảy số, đi thực tập gặp sếp dễ thương, việc nhẹ lương cao, đúng chuyên ngành mơ ước.</p>
                  <p>— Năm mới của cô nương cứ chạy mượt như chương trình không lỗi: tiền vào tự cộng dồn, buồn phiền tự bị xoá khỏi hệ thống, còn deadline thì đứng ngoài chờ, không được phép chạy vào.</p>
                  <p className="mt-2">
                    Năm mới 2027, chúc Thu Phương rực rỡ như pháo hoa đêm giao
                    thừa, học giỏi, cười nhiều hơn chu môi. Mà này, sinh nhật của
                    Thu Phương là ngày nào thế? Nói toai nghe để toai ghi vào sổ
                    cái, sang năm còn chúc đúng ngày, không để cô nương phải nhắc.
                  </p>
                  <p className="font-hand mt-4 text-right text-3xl font-bold leading-tight">
                    — người bạn hay trêu Phương,
                    <br />
                    kiêm kế toán trưởng của lòng Phương
                  </p>
                </div>
              </article>
              <button
                onClick={() => {
                  setLixiRound((round) => round + 1);
                  setStage('lixi');
                  window.scrollTo({ top: 0, behavior: 'auto' });
                }}
                className="btn-tet mt-8 rounded-xl bg-amber-400 px-8 py-3.5 font-extrabold text-[#57101a]"
              >
                Rút phong bao lì xì nè →
              </button>
            </>
          )}
        </section>
      )}

      {/* ===== Màn rút phong bao lì xì: hiện hết mệnh giá, đóng lại, Puw chọn ===== */}
      {loggedIn && stage === 'lixi' && (
        <section className="relative z-20 mx-auto w-full max-w-4xl px-4 pb-16 pt-8 text-center sm:px-8">
          <span className="sticker-label rounded-md px-3 py-1 text-sm font-bold tracking-wide">
            nhân phẩm check
          </span>
          <h2 className="font-display mt-4 text-4xl sm:text-6xl">
            Rút phong bao lì xì nè cô nương
          </h2>
          <p className="mx-auto mt-3 max-w-md text-amber-100/90">
            {lixiPhase === 'flying'
              ? 'Tiền đang bay nè cô nương, nhìn cho kỹ mệnh giá đi.'
              : lixiPhase === 'insert'
                ? 'Từng tờ chui vào từng phong bao rồi đó.'
                : lixiPhase === 'shuffle'
                  ? 'Xáo trộn nè, nhanh vậy ai mà nhìn kịp.'
                  : lixiPhase === 'closed'
                    ? 'Xong rồi. Nhân phẩm kế toán của Puw tới đâu, chọn một bao đi.'
                    : 'Puw rút trúng 10k! Toai ghi nợ sổ cái rồi, Tết gặp nhau thanh toán, cấm bùng kèo.'}
          </p>
          {(lixiPhase === 'flying' || lixiPhase === 'insert') && (
            <div className="pointer-events-none absolute inset-0 z-30" aria-hidden="true">
              {[
                { amount: 10, bg: '#b7a642', fg: '#3d3410', x1: '-34vw', y1: '-24vh', r1: '-24deg', x2: '26vw', y2: '-30vh', r2: '18deg', x3: '-18vw', y3: '16vh', r3: '-10deg', ix: '-252px', iy: '10px' },
                { amount: 20, bg: '#4a7fb5', fg: '#0e2c47', x1: '32vw', y1: '-20vh', r1: '22deg', x2: '-30vw', y2: '10vh', r2: '-20deg', x3: '20vw', y3: '22vh', r3: '12deg', ix: '-84px', iy: '10px' },
                { amount: 50, bg: '#c46a9a', fg: '#4a1030', x1: '-28vw', y1: '20vh', r1: '16deg', x2: '30vw', y2: '-26vh', r2: '-16deg', x3: '0vw', y3: '-32vh', r3: '8deg', ix: '84px', iy: '10px' },
                { amount: 100, bg: '#5d9b6a', fg: '#123d20', x1: '30vw', y1: '18vh', r1: '-18deg', x2: '-26vw', y2: '-28vh', r2: '24deg', x3: '24vw', y3: '-8vh', r3: '-12deg', ix: '252px', iy: '10px' },
                { amount: 200, bg: '#c96a3b', fg: '#4a1e08', x1: '0vw', y1: '-32vh', r1: '14deg', x2: '-34vw', y2: '14vh', r2: '-22deg', x3: '30vw', y3: '20vh', r3: '16deg', ix: '0px', iy: '240px' },
              ].map((note, i) => (
                <span
                  key={note.amount}
                  className={`banknote ${lixiPhase === 'flying' ? 'note-flying' : 'note-inserting'}`}
                  style={{
                    background: note.bg,
                    color: note.fg,
                    animationDelay: `${i * 0.16}s`,
                    ['--x1' as string]: note.x1, ['--y1' as string]: note.y1, ['--r1' as string]: note.r1,
                    ['--x2' as string]: note.x2, ['--y2' as string]: note.y2, ['--r2' as string]: note.r2,
                    ['--x3' as string]: note.x3, ['--y3' as string]: note.y3, ['--r3' as string]: note.r3,
                    ['--ix' as string]: note.ix, ['--iy' as string]: note.iy,
                  }}
                >
                  <img
                    src={MONEY_IMAGES[note.amount]}
                    alt={`Tờ ${note.amount}.000 đồng`}
                    className="h-full w-full object-cover"
                    draggable={false}
                  />
                </span>
              ))}
            </div>
          )}
          <div className="relative mx-auto mt-10 flex max-w-2xl flex-wrap justify-center gap-4 sm:gap-6">
            {lixiAmounts.map((amount, index) => {
              const faceUp = lixiPhase === 'insert' || lixiPhase === 'picked';
              return (
                <button
                  key={index}
                  disabled={lixiPhase !== 'closed'}
                  onClick={() => {
                    // Chọn bao nào cũng ra 10k, các bao còn lại mở hết cho đỡ tiếc.
                    const others = [20, 50, 100, 200].sort(() => Math.random() - 0.5);
                    setLixiAmounts(
                      lixiAmounts.map((_, i) => (i === index ? 10 : others.pop() ?? 20)),
                    );
                    setLixiPicked(index);
                    setLixiPlays((plays) => plays + 1);
                    setLixiPhase('picked');
                  }}
                  aria-label={faceUp ? `Phong bao ${amount}k` : 'Phong bao lì xì'}
                  className={`group hard-shadow relative h-44 w-32 shrink-0 rounded-lg border-2 border-[#2c0a10] bg-[#b91c1c] transition enabled:hover:-translate-y-2 disabled:cursor-default sm:h-52 sm:w-36 ${lixiPhase === 'shuffle' ? 'lixi-shuffling' : ''} ${lixiPhase === 'picked' ? 'lixi-opened' : ''} ${lixiPhase === 'picked' && index === lixiPicked ? 'z-20 ring-4 ring-amber-300' : ''}`}
                  style={{
                    transform: `rotate(${(index - 2) * 3}deg)${lixiPhase === 'picked' && index === lixiPicked ? ' scale(1.28)' : ''}`,
                    opacity: lixiPhase === 'picked' && index !== lixiPicked ? 0.75 : 1,
                    animationDelay: `${index * 0.045}s`,
                    zIndex: lixiPhase === 'shuffle' ? 10 + index : undefined,
                    ['--tilt' as string]: `${(index - 2) * 3}deg`,
                    ['--gx' as string]: `${[252, 84, -84, -252, 0][index]}px`,
                    ['--gy' as string]: `${index === 4 ? -125 : 115}px`,
                    ['--split' as string]: `${index % 2 === 0 ? -95 : 95}px`,
                  }}
                >
                  <span className="absolute inset-x-3 top-3 rounded-b-[2rem] border-b-2 border-amber-300/60 pb-2 text-center text-xs font-semibold tracking-widest text-amber-200">
                    LÌ XÌ
                  </span>
                  {faceUp ? (
                    <span className="flex h-full flex-col items-center justify-center gap-1 px-2">
                      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-400 text-2xl font-bold text-red-800 shadow-lg">
                        福
                      </span>
                      <img
                        src={MONEY_IMAGES[amount]}
                        alt={`Tờ ${amount}.000 đồng`}
                        className="w-28 rounded-sm border border-[#2c0a10]/50 shadow-md sm:w-32"
                        draggable={false}
                      />
                    </span>
                  ) : (
                    <span className="flex h-full flex-col items-center justify-center gap-2 px-2">
                      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-amber-400 text-3xl font-bold text-red-800 shadow-lg">
                        福
                      </span>
                      <span className="font-hand text-2xl font-semibold text-amber-100/90">
                        chọn toai nè
                      </span>
                    </span>
                  )}
                </button>
              );
            })}
          </div>
          {lixiPhase === 'picked' && lixiPopup && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4">
              <div className="lixi-pop relative flex w-full max-w-xl items-stretch gap-4 rounded-lg border-2 border-[#2c0a10] bg-[#fff8ea] px-5 py-6 text-[#57101a] shadow-[8px_8px_0_rgba(0,0,0,0.4)] sm:gap-5 sm:px-6">
                <span className="tape" aria-hidden="true" />
                <div className="flex w-2/5 shrink-0 flex-col items-center justify-center gap-3">
                  <img
                    src={MONEY_IMAGES[10]}
                    alt="Tờ 10.000 đồng"
                    className="w-full -rotate-3 rounded-sm border border-[#2c0a10]/50 shadow-md"
                    draggable={false}
                  />
                  <p className="font-hand text-2xl font-bold">10.000 đồng</p>
                </div>
                <div className="min-w-0 flex-1 text-left">
                  <p className="font-hand text-3xl font-bold">10k nè cô nương</p>
                  <p className="mt-2 text-[15px] leading-relaxed">
                    Chụp màn hình này lại rồi gửi toai làm bằng chứng nha.
                    Không chụp là toai giả vờ quên, sổ cái cũng không ghi đâu
                    đó.
                  </p>
                  <p className="mt-2 text-[15px] leading-relaxed">
                    Mấy bao kia mở hết rồi đó, nhìn cho đỡ tiếc thôi chứ không
                    đổi được đâu. Nhân phẩm kế toán của Puw, toai xin phép
                    không bình luận thêm.
                  </p>
                  <p className="mt-2 text-[15px] font-semibold leading-relaxed">
                    {lixiPlays < 2
                      ? 'Cô nương còn một lượt rút nữa đó, cân nhắc cho kỹ nha.'
                      : 'Hết hai lượt rồi nha, kết quả này chốt sổ luôn.'}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    {lixiPlays < 2 && (
                      <button
                        type="button"
                        onClick={() => setLixiRound((round) => round + 1)}
                        className="btn-tet rounded-lg px-5 py-2.5 font-bold"
                      >
                        Rút lại nè, chưa phục
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setLixiPopup(false)}
                      className="btn-tet rounded-lg px-5 py-2.5 font-bold"
                    >
                      Để toai ngắm thêm
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
          {lixiPhase === 'picked' && (
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              {lixiPlays < 2 && (
                <button
                  onClick={() => setLixiRound((round) => round + 1)}
                  className="btn-tet rounded-xl bg-amber-400 px-8 py-3.5 font-extrabold text-[#57101a]"
                >
                  Rút lại nè, chưa phục
                </button>
              )}
              <button
                onClick={() => {
                  setStage('main');
                  window.scrollTo({ top: 0, behavior: 'auto' });
                }}
                className="btn-tet rounded-xl bg-[#fff8ea] px-8 py-3.5 font-extrabold text-[#57101a]"
              >
                Xem lại album của Puw
              </button>
            </div>
          )}
        </section>
      )}

      {loggedIn && stage === 'main' && (
      <main className="relative z-20 mx-auto w-full max-w-4xl px-4 pb-24 pt-8 sm:px-8">
        {/* ===== Cảnh 1: Album ảnh của Puw (4 ảnh thật, cổng mở là từng tấm đập vào, bấm để xem lớn) ===== */}
        {stage === 'main' && (
          <section id="album-phuong" className="mt-4 text-center">
            <span className="sticker-label rounded-md px-3 py-1 text-sm font-bold tracking-wide">
              album của Puw · 4 tấm
            </span>
            <h2 className="font-display mt-4 text-4xl sm:text-6xl">
              Ảnh xinh của Puw
            </h2>
            <p className="font-hand mt-2 text-2xl text-amber-200">
              bốn tấm tui thích nhất, bấm vào ảnh để xem lớn nè
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6">
              {PHOTOS.map((photo, index) => (
                <button
                  key={photo.src}
                  onClick={() => setLightboxIndex(index)}
                  className="polaroid-paper hard-shadow relative rounded-sm border-2 border-[#2c0a10] p-2.5 pb-3 text-left transition hover:-translate-y-1"
                  style={{ transform: `rotate(${photo.tilt}deg)` }}
                >
                  <span className="tape" aria-hidden="true" />
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className="aspect-[3/4] w-full rounded object-cover"
                  />
                  <span className="font-hand mt-1 flex items-center justify-center gap-1.5 text-center text-[22px] font-semibold leading-tight">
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
              className="btn-tet mt-12 rounded-xl bg-amber-400 px-9 py-4 text-lg font-extrabold text-[#57101a]"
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
