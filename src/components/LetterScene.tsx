import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, Heart, Images, MailOpen, Sparkles } from 'lucide-react';
import { letterConfig } from '../data/letter';
import { siteConfig } from '../data/siteConfig';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface LetterSceneProps {
  onReadingChange: (isReading: boolean) => void;
  onGoToFireworks: () => void;
  onGoToGallery: () => void;
}

export function LetterScene({
  onReadingChange,
  onGoToFireworks,
  onGoToGallery,
}: LetterSceneProps) {
  const reducedMotion = useReducedMotion();
  const [stage, setStage] = useState<'closed' | 'opening' | 'open'>('closed');
  const openTimerRef = useRef<number | null>(null);

  useEffect(() => {
    onReadingChange(stage === 'open');
  }, [onReadingChange, stage]);

  useEffect(() => {
    return () => {
      if (openTimerRef.current !== null) {
        window.clearTimeout(openTimerRef.current);
      }
      onReadingChange(false);
    };
  }, [onReadingChange]);

  const handleOpenEnvelope = () => {
    if (stage !== 'closed') return;

    if (reducedMotion) {
      setStage('open');
      return;
    }

    setStage('opening');
    openTimerRef.current = window.setTimeout(() => {
      setStage('open');
    }, 750);
  };

  const handleCloseLetter = () => {
    if (openTimerRef.current !== null) {
      window.clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
    setStage('closed');
  };

  return (
    <section
      aria-labelledby="letter-heading"
      className="mx-auto flex min-h-[calc(100dvh-6rem)] w-full max-w-3xl flex-col items-center justify-center px-4 pb-28 pt-16 sm:px-6"
    >
      <AnimatePresence mode="wait">
        {stage !== 'open' ? (
          <motion.div
            key="envelope-view"
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -12, scale: 0.97 }}
            transition={{ duration: reducedMotion ? 0.05 : 0.35 }}
            className="flex w-full max-w-md flex-col items-center text-center"
          >
            <p className="inline-flex items-center gap-2 rounded-full border border-warmgold-200/15 bg-white/[0.04] px-3.5 py-1 text-xs font-medium tracking-[0.18em] uppercase text-warmgold-200/90">
              <Sparkles className="h-3.5 w-3.5 text-softpink-300" aria-hidden="true" />
              <span>{letterConfig.eyebrow}</span>
            </p>

            <h2
              id="letter-heading"
              className="font-display text-glow-gold mt-4 text-2xl font-semibold text-ivory-50 sm:text-3xl"
            >
              “{letterConfig.envelopeHint}”
            </h2>

            {/* Phong thư tương tác */}
            <button
              type="button"
              onClick={handleOpenEnvelope}
              disabled={stage === 'opening'}
              aria-label={letterConfig.openEnvelopeLabel}
              className="group relative mt-10 w-full max-w-[330px] cursor-pointer rounded-2xl p-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warmgold-300"
            >
              <div className="relative mx-auto h-52 w-full sm:h-56" style={{ perspective: '900px' }}>
                {/* Tờ thư nhô nhẹ lên khi mở nắp */}
                <motion.div
                  aria-hidden="true"
                  animate={
                    stage === 'opening' && !reducedMotion
                      ? { y: -48, opacity: 1 }
                      : { y: 8, opacity: 0.95 }
                  }
                  transition={{ duration: 0.55, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-x-4 top-3 bottom-4 rounded-xl border border-warmgold-300/30 bg-ivory-50 p-4 text-left shadow-lg"
                >
                  <p className="font-display text-sm font-semibold text-[#3a2a24]">
                    {letterConfig.opening}
                  </p>
                  <div className="mt-2.5 space-y-1.5">
                    <div className="h-1.5 w-4/5 rounded bg-[#dfd2c0]" />
                    <div className="h-1.5 w-3/5 rounded bg-[#e7dccd]" />
                    <div className="h-1.5 w-2/3 rounded bg-[#e7dccd]" />
                  </div>
                </motion.div>

                {/* Thân phong thư */}
                <div className="relative h-full w-full overflow-hidden rounded-2xl border border-warmgold-200/30 bg-gradient-to-br from-[#231942] via-[#171232] to-[#0e122b] shadow-2xl transition-transform duration-300 group-hover:-translate-y-1">
                  {/* Nếp gấp chéo mặt trước */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(150deg, rgba(247, 216, 150, 0.08) 0%, transparent 48%), linear-gradient(210deg, rgba(245, 172, 201, 0.09) 0%, transparent 48%)',
                    }}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-28 border-t border-warmgold-200/15 bg-gradient-to-t from-[#111533] to-[#1a153a]/90"
                    style={{
                      clipPath: 'polygon(0 100%, 50% 18%, 100% 100%)',
                    }}
                  />

                  {/* Tên người nhận trên phong bì */}
                  <div className="relative z-10 flex h-full flex-col items-center justify-end pb-5">
                    <span className="text-[11px] tracking-[0.2em] uppercase text-warmgold-200/70">
                      Gửi {letterConfig.recipientName}
                    </span>
                  </div>
                </div>

                {/* Nắp phong thư */}
                <motion.div
                  aria-hidden="true"
                  animate={
                    stage === 'opening' && !reducedMotion
                      ? { rotateX: 165 }
                      : { rotateX: 0 }
                  }
                  transition={{ duration: 0.45, ease: 'easeInOut' }}
                  style={{
                    transformOrigin: 'top center',
                    clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                  }}
                  className="absolute inset-x-0 top-0 z-20 h-32 rounded-t-2xl border-t border-warmgold-200/35 bg-gradient-to-b from-[#2b1f52] to-[#1c163a]"
                />

                {/* Dấu sáp niêm phong hình trái tim */}
                <motion.div
                  aria-hidden="true"
                  animate={
                    stage === 'opening'
                      ? { opacity: 0, scale: 0.75 }
                      : { opacity: 1, scale: 1 }
                  }
                  transition={{ duration: 0.25 }}
                  className="absolute left-1/2 top-[104px] z-30 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-warmgold-200/50 bg-gradient-to-br from-heartrose-400 to-heartrose-500 shadow-lg transition-transform duration-300 group-hover:scale-110"
                >
                  <Heart className="h-5 w-5 fill-ivory-50/90 text-ivory-50" />
                </motion.div>
              </div>

              <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-warmgold-200/30 bg-warmgold-300/15 px-5 py-2.5 text-sm font-medium text-warmgold-200 transition-colors group-hover:bg-warmgold-300/25">
                <MailOpen className="h-4 w-4" aria-hidden="true" />
                <span>{letterConfig.openEnvelopeLabel}</span>
              </span>
            </button>
          </motion.div>
        ) : (
          <motion.article
            key="letter-reading-view"
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: reducedMotion ? 0.05 : 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-2xl"
          >
            <div className="relative overflow-hidden rounded-3xl border border-warmgold-300/35 bg-ivory-50 px-6 py-8 text-[#29211d] shadow-2xl sm:px-12 sm:py-12">
              {/* Viền trang trí mảnh bên trong lá thư */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3 rounded-2xl border border-[#dec7a4]/50"
              />

              <div className="relative z-10">
                <div className="mb-6 flex items-center justify-between border-b border-[#e5d6be] pb-4">
                  <span className="text-xs font-medium tracking-[0.18em] uppercase text-[#8a6d4b]">
                    {siteConfig.countdown.targetDisplayText}
                  </span>
                  <Heart
                    className="h-4 w-4 fill-heartrose-500/80 text-heartrose-500"
                    aria-hidden="true"
                  />
                </div>

                <h2
                  id="letter-heading"
                  className="font-display text-2xl font-semibold text-[#231915] sm:text-3xl"
                >
                  {letterConfig.opening}
                </h2>

                <div className="mt-6 space-y-4 text-[15px] leading-[1.85] text-[#3a2f29] sm:text-base">
                  {letterConfig.paragraphs.map((paragraph, index) => (
                    <motion.p
                      key={index}
                      initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: reducedMotion ? 0 : 0.4,
                        delay: reducedMotion ? 0 : Math.min(index * 0.08, 0.32),
                      }}
                    >
                      {paragraph}
                    </motion.p>
                  ))}
                </div>

                <div className="mt-8 border-t border-[#e5d6be] pt-6">
                  <p className="font-display text-lg font-medium italic text-[#2c211c] sm:text-xl">
                    {letterConfig.closing}
                  </p>
                  <p className="mt-4 whitespace-pre-line text-sm font-semibold leading-relaxed text-[#6b4f35] sm:text-base">
                    {letterConfig.signature}
                  </p>
                  {letterConfig.postscript && (
                    <p className="mt-5 text-xs leading-relaxed text-[#7c6a5c]">
                      {letterConfig.postscript}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Thanh điều hướng dưới lá thư */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleCloseLetter}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-ivory-100 transition-colors hover:bg-white/10"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>{letterConfig.closeLetterLabel}</span>
              </button>

              <button
                type="button"
                onClick={onGoToFireworks}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-warmgold-200/30 bg-warmgold-300/15 px-5 py-2.5 text-sm font-medium text-warmgold-200 transition-colors hover:bg-warmgold-300/25"
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>{siteConfig.navLabels.newyear}</span>
              </button>

              <button
                type="button"
                onClick={onGoToGallery}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-softpink-300/30 bg-softpink-300/15 px-5 py-2.5 text-sm font-medium text-softpink-200 transition-colors hover:bg-softpink-300/25"
              >
                <Images className="h-4 w-4" aria-hidden="true" />
                <span>{siteConfig.navLabels.gallery}</span>
              </button>
            </div>
          </motion.article>
        )}
      </AnimatePresence>
    </section>
  );
}
