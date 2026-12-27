import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Sparkles, X } from 'lucide-react';
import { PhotoItem } from '../data/photos';
import { siteConfig } from '../data/siteConfig';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface LightboxProps {
  photos: PhotoItem[];
  activeIndex: number | null;
  failedIds: Record<string, boolean>;
  onImageError: (id: string) => void;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function Lightbox({
  photos,
  activeIndex,
  failedIds,
  onImageError,
  onClose,
  onPrev,
  onNext,
}: LightboxProps) {
  const reducedMotion = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const isOpen = activeIndex !== null && photos[activeIndex] !== undefined;
  const activePhoto = isOpen ? photos[activeIndex] : null;

  // Khóa cuộn trang và quản lý focus khi mở/đóng Lightbox
  useEffect(() => {
    if (!isOpen) return undefined;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 20);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus?.();
    };
  }, [isOpen]);

  // Preload ảnh kế tiếp và ảnh trước để chuyển ảnh mượt mà
  useEffect(() => {
    if (!isOpen || activeIndex === null || photos.length <= 1) return;
    const prevIndex = (activeIndex - 1 + photos.length) % photos.length;
    const nextIndex = (activeIndex + 1) % photos.length;

    [photos[prevIndex], photos[nextIndex]].forEach((item) => {
      if (item && !failedIds[item.id]) {
        const img = new Image();
        img.src = item.src;
      }
    });
  }, [activeIndex, failedIds, isOpen, photos]);

  // Phím Escape, mũi tên trái/phải và giữ focus (focus trap) trong modal
  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        onPrev();
        return;
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        onNext();
        return;
      }
      if (event.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])',
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose, onNext, onPrev]);

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    if (event.touches.length !== 1) return;
    touchStartRef.current = {
      x: event.touches[0].clientX,
      y: event.touches[0].clientY,
    };
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    if (!touchStartRef.current || event.changedTouches.length !== 1) return;
    const dx = event.changedTouches[0].clientX - touchStartRef.current.x;
    const dy = event.changedTouches[0].clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0) {
        onNext();
      } else {
        onPrev();
      }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && activePhoto && activeIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Xem ảnh kỷ niệm: ${activePhoto.caption}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0.05 : 0.22 }}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              onClose();
            }
          }}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="fixed inset-0 z-50 flex items-center justify-center bg-midnight-950/90 p-3 backdrop-blur-md sm:p-6"
        >
          <motion.div
            ref={dialogRef}
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: reducedMotion ? 0.05 : 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="glass-panel relative flex max-h-[92dvh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl p-4 shadow-2xl sm:p-6"
          >
            {/* Header thanh điều khiển */}
            <div className="mb-3 flex items-center justify-between gap-3">
              <span className="text-xs font-medium tracking-wider text-warmgold-200/85 sm:text-sm">
                {activeIndex + 1} / {photos.length}
                {activePhoto.date ? ` · ${activePhoto.date}` : ''}
              </span>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Đóng khung xem ảnh"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-ivory-100 transition-colors hover:bg-white/15 hover:text-white"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Khung hiển thị ảnh giữ nguyên tỉ lệ gốc */}
            <div className="relative flex min-h-[220px] flex-1 items-center justify-center overflow-hidden rounded-2xl bg-midnight-950/85 p-2 sm:p-3">
              {failedIds[activePhoto.id] ? (
                <div className="flex max-w-sm flex-col items-center justify-center px-6 py-12 text-center">
                  <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-warmgold-200/25 bg-warmgold-300/10">
                    <Sparkles className="h-5 w-5 text-warmgold-200" aria-hidden="true" />
                  </div>
                  <p className="text-sm font-medium text-ivory-100">
                    {siteConfig.gallery.missingPhotoLabel}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-ivory-200/65">
                    {siteConfig.gallery.missingPhotoHint}
                  </p>
                  <p className="mt-2 rounded bg-white/5 px-2 py-1 font-mono text-[11px] text-warmgold-200/80">
                    {activePhoto.src}
                  </p>
                </div>
              ) : (
                <img
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  decoding="async"
                  onLoad={(e) => {
                    if (e.currentTarget.naturalWidth === 0) {
                      onImageError(activePhoto.id);
                    }
                  }}
                  onError={() => onImageError(activePhoto.id)}
                  className="mx-auto block h-auto max-h-[58dvh] w-auto max-w-full rounded-lg object-contain sm:max-h-[64dvh]"
                />
              )}

              {photos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={onPrev}
                    aria-label="Ảnh trước"
                    className="absolute left-2 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-midnight-950/75 text-ivory-50 backdrop-blur-sm transition-colors hover:bg-midnight-800 sm:left-3 sm:h-11 sm:w-11"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={onNext}
                    aria-label="Ảnh tiếp theo"
                    className="absolute right-2 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-midnight-950/75 text-ivory-50 backdrop-blur-sm transition-colors hover:bg-midnight-800 sm:right-3 sm:h-11 sm:w-11"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            {/* Caption và ghi chú */}
            <div className="mt-4 text-center">
              <p className="font-display text-lg font-medium text-ivory-50 sm:text-xl">
                {activePhoto.caption}
              </p>
              {activePhoto.note && (
                <p className="mx-auto mt-1.5 max-w-xl text-xs leading-relaxed text-ivory-100/75 sm:text-sm">
                  {activePhoto.note}
                </p>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
