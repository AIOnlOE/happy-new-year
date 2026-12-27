import { motion } from 'framer-motion';
import { ArrowRight, MoonStar, Sparkles } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface IntroSceneProps {
  onStart: () => void;
  isMusicUnavailable: boolean;
  isMutedByUser: boolean;
}

export function IntroScene({
  onStart,
  isMusicUnavailable,
  isMutedByUser,
}: IntroSceneProps) {
  const reducedMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="intro-heading"
      className="mx-auto flex min-h-[calc(100dvh-6rem)] w-full max-w-2xl flex-col items-center justify-center px-4 py-12 text-center sm:px-6"
    >
      <motion.div
        initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reducedMotion ? 0.05 : 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-center"
      >
        <div
          aria-hidden="true"
          className="mb-6 flex h-14 w-14 items-center justify-center rounded-full border border-warmgold-200/25 bg-warmgold-300/10 shadow-glow"
        >
          <MoonStar className="h-6 w-6 text-warmgold-200" />
        </div>

        <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-warmgold-200/15 bg-white/[0.04] px-3.5 py-1 text-xs font-medium tracking-[0.18em] uppercase text-warmgold-200/90">
          <Sparkles className="h-3.5 w-3.5 text-softpink-300" aria-hidden="true" />
          <span>{siteConfig.intro.eyebrow}</span>
        </p>

        <h1
          id="intro-heading"
          className="font-display text-glow-gold mt-2 text-3xl font-semibold leading-tight tracking-tight text-ivory-50 sm:text-5xl md:text-[3.4rem]"
        >
          {siteConfig.intro.title}
        </h1>

        <p className="mt-3 text-sm font-medium text-softpink-200 sm:text-base">
          Dành riêng cho {siteConfig.recipientName}
        </p>

        <p className="font-display mt-6 max-w-xl text-lg italic leading-relaxed text-warmgold-200/95 sm:text-2xl">
          “{siteConfig.intro.lead}”
        </p>

        <p className="mt-4 max-w-lg text-sm leading-relaxed text-ivory-100/80 sm:text-base">
          {siteConfig.intro.message}
        </p>

        <motion.button
          type="button"
          onClick={onStart}
          whileHover={reducedMotion ? undefined : { scale: 1.03, y: -1 }}
          whileTap={reducedMotion ? undefined : { scale: 0.98 }}
          className="group mt-9 inline-flex min-h-[48px] items-center justify-center gap-3 rounded-full border border-warmgold-200/40 bg-gradient-to-r from-warmgold-300/20 via-softpink-300/20 to-warmgold-300/20 px-7 py-3.5 text-sm font-medium text-ivory-50 shadow-glow transition-all hover:border-warmgold-200/70 hover:from-warmgold-300/30 hover:via-softpink-300/30 hover:to-warmgold-300/30 sm:px-8 sm:text-base"
        >
          <span>{siteConfig.intro.startButton}</span>
          <ArrowRight
            className="h-4 w-4 text-warmgold-200 transition-transform duration-300 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </motion.button>

        {!isMusicUnavailable && !isMutedByUser && (
          <p className="mt-4 text-xs text-ivory-200/55">
            {siteConfig.intro.audioHint}
          </p>
        )}
      </motion.div>
    </section>
  );
}
