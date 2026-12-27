import { AnimatePresence, motion } from 'framer-motion';
import { Clock, Images, Lock, Sparkles } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { CountdownBreakdown, padTwoDigits } from '../utils/countdown';

interface CountdownSceneProps {
  countdown: CountdownBreakdown;
  isNewYear: boolean;
  onGoToGallery: () => void;
  onGoToNewYear: () => void;
}

interface TimeBlockProps {
  value: string;
  label: string;
  reducedMotion: boolean;
}

function TimeBlock({ value, label, reducedMotion }: TimeBlockProps) {
  return (
    <div className="glass-panel flex flex-col items-center justify-center rounded-2xl px-3 py-4 shadow-glow sm:rounded-3xl sm:px-4 sm:py-6">
      <div className="relative flex h-12 w-full items-center justify-center overflow-hidden sm:h-16">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={value}
            initial={reducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: reducedMotion ? 0 : 0.24, ease: 'easeOut' }}
            className="font-display text-glow-gold tabular-nums text-4xl font-semibold tracking-tight text-warmgold-200 sm:text-5xl md:text-6xl"
          >
            {value}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="mt-1.5 text-[11px] font-medium tracking-[0.18em] uppercase text-ivory-200/70 sm:text-xs">
        {label}
      </span>
    </div>
  );
}

export function CountdownScene({
  countdown,
  isNewYear,
  onGoToGallery,
  onGoToNewYear,
}: CountdownSceneProps) {
  const reducedMotion = useReducedMotion();

  if (isNewYear) {
    return (
      <section
        aria-labelledby="post-midnight-heading"
        className="mx-auto flex min-h-[calc(100dvh-7rem)] w-full max-w-2xl flex-col items-center justify-center px-4 py-12 text-center sm:px-6"
      >
        <div className="glass-panel w-full rounded-3xl p-6 shadow-glow sm:p-10">
          <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full border border-warmgold-300/30 bg-warmgold-300/15">
            <Sparkles className="h-5 w-5 text-warmgold-200" aria-hidden="true" />
          </div>
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-warmgold-200/85">
            {siteConfig.countdown.targetDisplayText}
          </p>
          <h2
            id="post-midnight-heading"
            className="font-display text-glow-gold mt-3 text-2xl font-semibold text-ivory-50 sm:text-4xl"
          >
            {siteConfig.countdown.postMidnightBanner}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-ivory-100/80 sm:text-base">
            Bầu trời pháo hoa 2027 và phong thư dành cho {siteConfig.recipientName} đã sẵn sàng.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={onGoToNewYear}
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2.5 rounded-full border border-warmgold-200/45 bg-warmgold-300/20 px-6 py-3 text-sm font-medium text-ivory-50 shadow-glow transition-colors hover:bg-warmgold-300/30 sm:w-auto"
            >
              <Sparkles className="h-4 w-4 text-warmgold-200" aria-hidden="true" />
              <span>{siteConfig.countdown.postMidnightButton}</span>
            </button>
            <button
              type="button"
              onClick={onGoToGallery}
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-medium text-ivory-100 transition-colors hover:bg-white/10 sm:w-auto"
            >
              <Images className="h-4 w-4 text-softpink-300" aria-hidden="true" />
              <span>{siteConfig.newYear.viewGalleryButton}</span>
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      aria-labelledby="countdown-heading"
      className="mx-auto flex min-h-[calc(100dvh-7rem)] w-full max-w-3xl flex-col items-center justify-center px-4 pb-24 pt-12 text-center sm:px-6"
    >
      <p className="inline-flex items-center gap-2 rounded-full border border-warmgold-200/15 bg-white/[0.04] px-3.5 py-1 text-xs font-medium tracking-[0.18em] uppercase text-warmgold-200/90">
        <Clock className="h-3.5 w-3.5 text-warmgold-300" aria-hidden="true" />
        <span>{siteConfig.countdown.eyebrow}</span>
      </p>

      <h2
        id="countdown-heading"
        className="font-display text-glow-gold mt-4 text-3xl font-semibold text-ivory-50 sm:text-4xl md:text-5xl"
      >
        {siteConfig.countdown.title}
      </h2>

      <p className="mt-3 max-w-xl text-sm leading-relaxed text-ivory-100/80 sm:text-base">
        {siteConfig.countdown.subtitle}
      </p>

      <div
        role="timer"
        aria-live="off"
        aria-label={`Đếm ngược tới ${siteConfig.countdown.targetDisplayText}`}
        className="mt-8 grid w-full max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4"
      >
        <TimeBlock
          value={padTwoDigits(countdown.days)}
          label="Ngày"
          reducedMotion={reducedMotion}
        />
        <TimeBlock
          value={padTwoDigits(countdown.hours)}
          label="Giờ"
          reducedMotion={reducedMotion}
        />
        <TimeBlock
          value={padTwoDigits(countdown.minutes)}
          label="Phút"
          reducedMotion={reducedMotion}
        />
        <TimeBlock
          value={padTwoDigits(countdown.seconds)}
          label="Giây"
          reducedMotion={reducedMotion}
        />
      </div>

      <p className="mt-5 text-xs text-ivory-200/65 sm:text-sm">
        Mốc thời gian: <span className="font-medium text-warmgold-200">{siteConfig.countdown.targetDisplayText}</span> ·{' '}
        {siteConfig.countdown.timezoneLabel}
      </p>

      <div className="mt-8 flex flex-col items-center gap-4">
        <button
          type="button"
          onClick={onGoToGallery}
          className="inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-full border border-softpink-300/35 bg-softpink-300/15 px-6 py-3 text-sm font-medium text-ivory-50 shadow-pinkglow transition-all hover:border-softpink-300/60 hover:bg-softpink-300/25"
        >
          <Images className="h-4 w-4 text-softpink-200" aria-hidden="true" />
          <span>{siteConfig.countdown.waitingMemoryButton}</span>
        </button>

        <p className="inline-flex max-w-md items-center gap-2 text-xs leading-relaxed text-ivory-200/60">
          <Lock className="h-3.5 w-3.5 shrink-0 text-warmgold-300/75" aria-hidden="true" />
          <span>{siteConfig.countdown.lockedHint}</span>
        </p>
      </div>
    </section>
  );
}
