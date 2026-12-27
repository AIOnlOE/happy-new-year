import { motion } from 'framer-motion';
import { ExternalLink, Heart, Images, Mail, Sparkles } from 'lucide-react';
import { isValidSpecialLinkUrl, siteConfig } from '../data/siteConfig';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { FireworksCanvas } from './FireworksCanvas';

interface NewYearSceneProps {
  onOpenLetter: () => void;
  onViewGallery: () => void;
}

export function NewYearScene({ onOpenLetter, onViewGallery }: NewYearSceneProps) {
  const reducedMotion = useReducedMotion();
  const hasSpecialLink = isValidSpecialLinkUrl(siteConfig.specialLink.url);

  return (
    <section
      aria-labelledby="newyear-heading"
      className="relative mx-auto flex min-h-[calc(100dvh-5rem)] w-full max-w-3xl flex-col items-center justify-center px-4 pb-28 pt-16 text-center sm:px-6"
    >
      <FireworksCanvas />

      {/* Nội dung chính có lớp nền nhẹ bảo vệ độ tương phản khi pháo hoa rực sáng */}
      <motion.div
        initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reducedMotion ? 0.05 : 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 flex w-full max-w-2xl flex-col items-center rounded-3xl border border-warmgold-200/15 bg-midnight-950/55 px-5 py-8 shadow-2xl backdrop-blur-[6px] sm:px-10 sm:py-11"
      >
        <div
          aria-hidden="true"
          className="mb-4 flex items-center gap-2 text-heartrose-400/90"
        >
          <Heart className="h-4 w-4 fill-heartrose-400/35" />
          <span className="h-px w-8 bg-warmgold-200/30" />
          <Sparkles className="h-4 w-4 text-warmgold-200" />
          <span className="h-px w-8 bg-warmgold-200/30" />
          <Heart className="h-4 w-4 fill-heartrose-400/35" />
        </div>

        <p className="text-xs font-medium tracking-[0.26em] uppercase text-warmgold-200/90 sm:text-sm">
          {siteConfig.newYear.eyebrow} · {siteConfig.newYear.year}
        </p>

        <h2
          id="newyear-heading"
          className="font-display text-glow-gold mt-3 text-3xl font-semibold leading-tight text-ivory-50 sm:text-5xl"
        >
          {siteConfig.newYear.headlinePrefix}{' '}
          <span className="text-softpink-200 text-glow-pink">
            {siteConfig.recipientName}
          </span>
        </h2>

        <p className="mt-5 max-w-xl text-sm leading-relaxed text-ivory-100/90 sm:text-base">
          {siteConfig.newYear.wish}
        </p>

        <div
          data-no-firework="true"
          className="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap"
        >
          <button
            type="button"
            onClick={onOpenLetter}
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-full border border-warmgold-200/50 bg-gradient-to-r from-warmgold-300/25 via-softpink-300/20 to-warmgold-300/25 px-7 py-3 text-sm font-medium text-ivory-50 shadow-glow transition-all hover:border-warmgold-200/80 hover:from-warmgold-300/35 hover:to-softpink-300/35 sm:w-auto"
          >
            <Mail className="h-4 w-4 text-warmgold-200" aria-hidden="true" />
            <span>{siteConfig.newYear.openLetterButton}</span>
          </button>

          <button
            type="button"
            onClick={onViewGallery}
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-medium text-ivory-100 transition-colors hover:bg-white/10 sm:w-auto"
          >
            <Images className="h-4 w-4 text-softpink-300" aria-hidden="true" />
            <span>{siteConfig.newYear.viewGalleryButton}</span>
          </button>

          {hasSpecialLink && (
            <a
              href={siteConfig.specialLink.url.trim()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-softpink-300/40 bg-softpink-300/15 px-6 py-3 text-sm font-medium text-softpink-200 transition-colors hover:bg-softpink-300/25 sm:w-auto"
            >
              <span>{siteConfig.specialLink.label}</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
        </div>

        <p className="mt-6 text-xs text-ivory-200/70">
          {siteConfig.newYear.tapHint}
        </p>
      </motion.div>
    </section>
  );
}
