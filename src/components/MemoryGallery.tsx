import { useCallback, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Camera, Clock, Heart, Sparkles } from 'lucide-react';
import { PhotoItem, PhotoOrientation, photos } from '../data/photos';
import { siteConfig } from '../data/siteConfig';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { CountdownBreakdown, padTwoDigits } from '../utils/countdown';
import { Lightbox } from './Lightbox';

interface MemoryGalleryProps {
  isNewYear: boolean;
  countdown: CountdownBreakdown;
  onBackToCountdown: () => void;
  onGoToNewYear: () => void;
}

function getSkeletonAspectClass(orientation: PhotoOrientation): string {
  switch (orientation) {
    case 'landscape':
      return 'aspect-[4/3]';
    case 'square':
      return 'aspect-square';
    case 'portrait':
    default:
      return 'aspect-[3/4]';
  }
}

interface PolaroidCardProps {
  photo: PhotoItem;
  index: number;
  hasError: boolean;
  reducedMotion: boolean;
  onImageError: (id: string) => void;
  onOpen: (index: number) => void;
}

function PolaroidCard({
  photo,
  index,
  hasError,
  reducedMotion,
  onImageError,
  onOpen,
}: PolaroidCardProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  const tilt = reducedMotion ? 0 : (photo.tiltDeg ?? (index % 2 === 0 ? -1.8 : 1.8));
  const floatOffset = index % 2 === 0 ? -4 : 4;

  return (
    <motion.div
      initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
      animate={
        reducedMotion
          ? { opacity: 1 }
          : {
              opacity: 1,
              y: [0, floatOffset, 0],
            }
      }
      transition={
        reducedMotion
          ? { duration: 0.05 }
          : {
              opacity: { duration: 0.5, delay: Math.min(index * 0.08, 0.4) },
              y: {
                duration: 6.5 + (index % 3) * 1.1,
                repeat: Infinity,
                repeatType: 'mirror',
                ease: 'easeInOut',
                delay: index * 0.35,
              },
            }
      }
      className={index % 2 === 1 ? 'sm:mt-6' : ''}
    >
      <button
        type="button"
        onClick={() => onOpen(index)}
        aria-label={`Mở lớn ảnh kỷ niệm: ${photo.caption}`}
        style={{
          transform: `rotate(${tilt}deg)`,
        }}
        className="polaroid-paper group relative block w-full rounded-[4px] p-3 pb-5 text-left shadow-polaroid transition-transform duration-300 ease-out hover:z-10 hover:rotate-0 hover:scale-[1.02] focus-visible:z-10 focus-visible:rotate-0"
      >
        {/* Miếng băng dính giấy trang trí phía trên */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-2.5 left-1/2 h-5 w-16 -translate-x-1/2 rounded-[2px] bg-warmgold-200/45 shadow-sm backdrop-blur-[2px]"
        />

        {/* Khung ảnh */}
        <div
          className={`relative w-full overflow-hidden rounded-[2px] bg-midnight-900 ${
            !isLoaded || hasError ? getSkeletonAspectClass(photo.orientation) : ''
          }`}
        >
          {hasError ? (
            <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-nebula-900 via-midnight-900 to-midnight-950 p-4 text-center text-ivory-100">
              <div className="mb-2.5 flex h-11 w-11 items-center justify-center rounded-full border border-warmgold-200/25 bg-warmgold-300/10">
                <Camera className="h-5 w-5 text-warmgold-200/85" aria-hidden="true" />
              </div>
              <p className="text-xs font-medium text-ivory-100/90 sm:text-sm">
                {siteConfig.gallery.missingPhotoLabel}
              </p>
              <p className="mt-1 font-mono text-[10px] text-warmgold-200/75 break-all">
                {photo.src}
              </p>
            </div>
          ) : (
            <>
              {!isLoaded && (
                <div
                  aria-hidden="true"
                  className="absolute inset-0 animate-pulse bg-gradient-to-br from-midnight-800 to-nebula-900"
                />
              )}
              <img
                src={photo.src}
                alt={photo.alt}
                loading={index < 2 ? 'eager' : 'lazy'}
                decoding="async"
                onLoad={(e) => {
                  if (e.currentTarget.naturalWidth === 0) {
                    onImageError(photo.id);
                    return;
                  }
                  setIsLoaded(true);
                }}
                onError={() => onImageError(photo.id)}
                className={`block h-auto w-full transition-opacity duration-500 ${
                  isLoaded ? 'opacity-100' : 'opacity-0'
                }`}
              />
            </>
          )}
        </div>

        {/* Chú thích viết tay trên mép dưới Polaroid */}
        <div className="mt-3.5 px-1">
          <p className="font-display text-base font-medium leading-snug text-[#27201d] sm:text-lg">
            {photo.caption}
          </p>
          {photo.date && (
            <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-[#74655c]">
              <Heart className="h-3 w-3 text-heartrose-500/80" aria-hidden="true" />
              <span>{photo.date}</span>
            </p>
          )}
        </div>
      </button>
    </motion.div>
  );
}

export function MemoryGallery({
  isNewYear,
  countdown,
  onBackToCountdown,
  onGoToNewYear,
}: MemoryGalleryProps) {
  const reducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});

  const handleImageError = useCallback((id: string) => {
    setFailedIds((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  }, []);

  const handleClose = useCallback(() => {
    setActiveIndex(null);
  }, []);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null || photos.length === 0) return null;
      return (prev - 1 + photos.length) % photos.length;
    });
  }, []);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null || photos.length === 0) return null;
      return (prev + 1) % photos.length;
    });
  }, []);

  return (
    <section
      aria-labelledby="gallery-heading"
      className="mx-auto w-full max-w-5xl px-4 pb-28 pt-16 sm:px-6 sm:pt-20"
    >
      {/* Thanh mini-countdown khi đang chờ giao thừa */}
      {!isNewYear && (
        <div className="mb-8 flex flex-wrap items-center justify-center gap-3">
          <div className="glass-panel inline-flex flex-wrap items-center justify-center gap-2.5 rounded-full px-4 py-2 text-xs text-ivory-100 sm:text-sm">
            <Clock className="h-3.5 w-3.5 text-warmgold-300" aria-hidden="true" />
            <span>Còn</span>
            <span className="tabular-nums font-medium text-warmgold-200">
              {countdown.days > 0 ? `${countdown.days} ngày ` : ''}
              {padTwoDigits(countdown.hours)}:{padTwoDigits(countdown.minutes)}:
              {padTwoDigits(countdown.seconds)}
            </span>
            <span>đến 2027</span>
          </div>

          <button
            type="button"
            onClick={onBackToCountdown}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs text-ivory-100 transition-colors hover:bg-white/10"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{siteConfig.gallery.backToCountdownButton}</span>
          </button>
        </div>
      )}

      {/* Tiêu đề Gallery */}
      <div className="mx-auto max-w-2xl text-center">
        <p className="inline-flex items-center gap-2 rounded-full border border-softpink-300/20 bg-softpink-300/10 px-3.5 py-1 text-xs font-medium tracking-[0.18em] uppercase text-softpink-200">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{siteConfig.gallery.eyebrow}</span>
        </p>

        <h2
          id="gallery-heading"
          className="font-display text-glow-gold mt-4 text-3xl font-semibold text-ivory-50 sm:text-4xl md:text-5xl"
        >
          {siteConfig.gallery.title}
        </h2>

        <p className="mt-3 text-sm leading-relaxed text-ivory-100/80 sm:text-base">
          {siteConfig.gallery.subtitle}
        </p>
      </div>

      {/* Lưới Polaroid */}
      {photos.length === 0 ? (
        <div className="glass-panel mx-auto mt-10 max-w-md rounded-3xl p-8 text-center">
          <p className="text-sm text-ivory-100/85">
            Chưa có mục ảnh nào trong <code>src/data/photos.ts</code>.
          </p>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-8 px-2 sm:grid-cols-2 sm:gap-9 lg:grid-cols-3 lg:gap-10">
          {photos.map((photo, index) => (
            <PolaroidCard
              key={photo.id}
              photo={photo}
              index={index}
              hasError={Boolean(failedIds[photo.id])}
              reducedMotion={reducedMotion}
              onImageError={handleImageError}
              onOpen={setActiveIndex}
            />
          ))}
        </div>
      )}

      {/* Hành động tiếp theo */}
      <div className="mt-14 flex flex-col items-center justify-center gap-4 text-center">
        {isNewYear ? (
          <button
            type="button"
            onClick={onGoToNewYear}
            className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full border border-warmgold-200/45 bg-gradient-to-r from-warmgold-300/20 to-softpink-300/20 px-7 py-3 text-sm font-medium text-ivory-50 shadow-glow transition-all hover:border-warmgold-200/70 hover:from-warmgold-300/30 hover:to-softpink-300/30 sm:text-base"
          >
            <Sparkles className="h-4 w-4 text-warmgold-200" aria-hidden="true" />
            <span>{siteConfig.gallery.continueToFireworksButton}</span>
          </button>
        ) : (
          <p className="max-w-md text-xs leading-relaxed text-ivory-200/65 sm:text-sm">
            {siteConfig.countdown.lockedHint}
          </p>
        )}
      </div>

      <Lightbox
        photos={photos}
        activeIndex={activeIndex}
        failedIds={failedIds}
        onImageError={handleImageError}
        onClose={handleClose}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </section>
  );
}
