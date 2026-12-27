import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface Star {
  x: number;
  y: number;
  radius: number;
  baseAlpha: number;
  twinkleSpeed: number;
  phase: number;
  tint: string;
}

const STAR_TINTS = [
  '255, 250, 240',
  '247, 216, 150',
  '245, 195, 218',
  '210, 224, 255',
];

function createStars(width: number, height: number): Star[] {
  const area = width * height;
  const count = Math.min(115, Math.max(45, Math.floor(area / 14500)));
  const stars: Star[] = [];

  for (let i = 0; i < count; i += 1) {
    stars.push({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: 0.6 + Math.random() * 1.45,
      baseAlpha: 0.25 + Math.random() * 0.65,
      twinkleSpeed: 0.5 + Math.random() * 1.4,
      phase: Math.random() * Math.PI * 2,
      tint: STAR_TINTS[i % STAR_TINTS.length],
    });
  }

  return stars;
}

export function NightSkyBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const glowLayerRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let stars = createStars(width, height);
    let rafId: number | null = null;

    const applySize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars = createStars(width, height);
    };

    const drawFrame = (timeMs: number) => {
      ctx.clearRect(0, 0, width, height);
      const t = timeMs * 0.001;

      for (let i = 0; i < stars.length; i += 1) {
        const star = stars[i];
        const alpha = reducedMotion
          ? star.baseAlpha
          : star.baseAlpha * (0.58 + 0.42 * Math.sin(t * star.twinkleSpeed + star.phase));

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${star.tint}, ${alpha.toFixed(3)})`;
        ctx.fill();

        if (star.radius > 1.75) {
          ctx.beginPath();
          ctx.arc(star.x, star.y, star.radius * 2.4, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${star.tint}, ${(alpha * 0.16).toFixed(3)})`;
          ctx.fill();
        }
      }
    };

    applySize();

    if (reducedMotion) {
      drawFrame(0);
      window.addEventListener('resize', applySize);
      return () => {
        window.removeEventListener('resize', applySize);
      };
    }

    const animate = (now: number) => {
      if (document.visibilityState === 'hidden') {
        rafId = null;
        return;
      }
      drawFrame(now);
      rafId = window.requestAnimationFrame(animate);
    };

    const handleVisibility = () => {
      if (document.visibilityState === 'visible' && rafId === null) {
        rafId = window.requestAnimationFrame(animate);
      } else if (document.visibilityState === 'hidden' && rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const handleResize = () => {
      applySize();
      if (reducedMotion) drawFrame(0);
    };

    rafId = window.requestAnimationFrame(animate);
    window.addEventListener('resize', handleResize);
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [reducedMotion]);

  // Parallax nhẹ theo con trỏ chuột trên desktop (tự tắt khi reducedMotion hoặc màn hình cảm ứng)
  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') return undefined;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) return undefined;

    const handlePointerMove = (event: PointerEvent) => {
      const layer = glowLayerRef.current;
      if (!layer) return;
      const offsetX = ((event.clientX / window.innerWidth) - 0.5) * -18;
      const offsetY = ((event.clientY / window.innerHeight) - 0.5) * -14;
      layer.style.transform = `translate3d(${offsetX.toFixed(1)}px, ${offsetY.toFixed(1)}px, 0)`;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, [reducedMotion]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Nền gradient bầu trời đêm sâu */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 85% 65% at 50% 10%, rgba(44, 29, 86, 0.65) 0%, rgba(12, 18, 46, 0.88) 48%, #050814 100%)',
        }}
      />

      {/* Ánh sáng nebula tím & vàng hồng dịu nhẹ */}
      <div
        ref={glowLayerRef}
        className="absolute -inset-8 transition-transform duration-700 ease-out will-change-transform"
      >
        <div
          className="absolute -top-24 left-1/4 h-[28rem] w-[28rem] rounded-full opacity-35 blur-[110px]"
          style={{
            background:
              'radial-gradient(circle, rgba(114, 72, 178, 0.55) 0%, transparent 72%)',
          }}
        />
        <div
          className="absolute top-1/3 -right-24 h-[24rem] w-[24rem] rounded-full opacity-25 blur-[100px]"
          style={{
            background:
              'radial-gradient(circle, rgba(233, 130, 173, 0.45) 0%, transparent 70%)',
          }}
        />
        <div
          className="absolute -bottom-24 left-1/3 h-[26rem] w-[26rem] rounded-full opacity-20 blur-[115px]"
          style={{
            background:
              'radial-gradient(circle, rgba(239, 194, 106, 0.35) 0%, transparent 72%)',
          }}
        />
      </div>

      {/* Lớp sao lấp lánh */}
      <canvas ref={canvasRef} className="absolute inset-0 block h-full w-full" />
    </div>
  );
}
