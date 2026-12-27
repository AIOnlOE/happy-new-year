import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface Rocket {
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  vx: number;
  vy: number;
  hue: string;
  isHeart: boolean;
  trail: Array<{ x: number; y: number }>;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  alpha: number;
  decay: number;
  size: number;
  gravity: number;
  drag: number;
  twinkle: boolean;
}

const PALETTES = [
  ['#FCEBC4', '#F7D896', '#EFC26A'], // Warm gold
  ['#FBD5E5', '#F5ACC9', '#F06A8A'], // Soft pink & heart rose
  ['#DCC8FF', '#B794F6', '#FBD5E5'], // Dreamy purple
  ['#BAE6FD', '#7DD3FC', '#FCF9F3'], // Starry blue & white glow
  ['#FCEBC4', '#FBD5E5', '#FFFFFF'], // Champagne & blush
];

const MAX_PARTICLES = 380;
const MAX_ROCKETS = 8;

const INTERACTIVE_SELECTOR =
  'button, a, input, select, textarea, [role="button"], [role="dialog"], [data-no-firework="true"]';

export function FireworksCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    // Tôn trọng prefers-reduced-motion: chỉ vẽ ánh sáng pháo hoa tĩnh dịu nhẹ, không chuyển động mạnh
    if (reducedMotion) {
      const drawStaticCelebration = () => {
        ctx.clearRect(0, 0, width, height);
        const anchors = [
          { x: width * 0.2, y: height * 0.24, color: 'rgba(247, 216, 150, 0.22)' },
          { x: width * 0.82, y: height * 0.28, color: 'rgba(245, 172, 201, 0.22)' },
          { x: width * 0.5, y: height * 0.16, color: 'rgba(186, 230, 253, 0.16)' },
        ];
        anchors.forEach((anchor) => {
          const grad = ctx.createRadialGradient(
            anchor.x,
            anchor.y,
            2,
            anchor.x,
            anchor.y,
            95,
          );
          grad.addColorStop(0, anchor.color);
          grad.addColorStop(1, 'transparent');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(anchor.x, anchor.y, 95, 0, Math.PI * 2);
          ctx.fill();
        });
      };

      drawStaticCelebration();
      const handleReducedResize = () => {
        resize();
        drawStaticCelebration();
      };
      window.addEventListener('resize', handleReducedResize);
      return () => {
        window.removeEventListener('resize', handleReducedResize);
      };
    }

    const rockets: Rocket[] = [];
    const particles: Particle[] = [];
    const pendingTimeouts: number[] = [];
    let rafId: number | null = null;
    let lastTime = performance.now();
    let shellCount = 0;

    const explode = (x: number, y: number, isHeart: boolean) => {
      const palette = isHeart
        ? ['#FBD5E5', '#F06A8A', '#FCEBC4']
        : PALETTES[Math.floor(Math.random() * PALETTES.length)];

      const availableBudget = Math.max(0, MAX_PARTICLES - particles.length);
      if (availableBudget < 12) {
        // Giữ trần particle để mượt mà trên mobile
        particles.splice(0, Math.min(particles.length, 48));
      }

      if (isHeart) {
        const count = 42;
        const scale = Math.min(width, height) < 480 ? 2.4 : 3.2;
        for (let i = 0; i < count; i += 1) {
          const t = (Math.PI * 2 * i) / count;
          const hx = 16 * Math.pow(Math.sin(t), 3);
          const hy = -(
            13 * Math.cos(t) -
            5 * Math.cos(2 * t) -
            2 * Math.cos(3 * t) -
            Math.cos(4 * t)
          );
          const jitter = 0.92 + Math.random() * 0.16;
          particles.push({
            x,
            y,
            vx: (hx / 16) * scale * jitter,
            vy: (hy / 16) * scale * jitter,
            color: palette[i % palette.length],
            alpha: 1,
            decay: 0.011 + Math.random() * 0.006,
            size: 2.1 + Math.random() * 1.1,
            gravity: 0.025,
            drag: 0.968,
            twinkle: i % 3 === 0,
          });
        }
        return;
      }

      const count = 44 + Math.floor(Math.random() * 18);
      const baseSpeed = Math.min(width, height) < 480 ? 3.2 : 4.2;

      for (let i = 0; i < count; i += 1) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.16;
        const speed = baseSpeed * (0.45 + Math.random() * 0.75);
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          color: palette[Math.floor(Math.random() * palette.length)],
          alpha: 1,
          decay: 0.013 + Math.random() * 0.008,
          size: 1.6 + Math.random() * 1.6,
          gravity: 0.045,
          drag: 0.965,
          twinkle: Math.random() < 0.35,
        });
      }
    };

    const launchRocketTo = (rawX: number, rawY: number, forceHeart = false) => {
      if (rockets.length >= MAX_ROCKETS) return;
      const targetX = Math.min(Math.max(rawX, 24), width - 24);
      const targetY = Math.min(Math.max(rawY, 44), height - 48);

      // Xuất phát từ cạnh dưới gần vị trí click/tap để pháo bay lên đúng điểm chạm
      const startX = Math.min(
        Math.max(targetX + (Math.random() - 0.5) * 56, 20),
        width - 20,
      );
      const startY = height + 12;

      const dx = targetX - startX;
      const dy = targetY - startY;
      const dist = Math.hypot(dx, dy);
      const framesToTarget = Math.max(20, Math.min(34, dist / 20));

      shellCount += 1;
      const isHeart = forceHeart || shellCount % 4 === 0;

      rockets.push({
        x: startX,
        y: startY,
        targetX,
        targetY,
        vx: dx / framesToTarget,
        vy: dy / framesToTarget,
        hue: isHeart ? '#F5ACC9' : '#F7D896',
        isHeart,
        trail: [],
      });
    };

    // Một thao tác pointerdown tương ứng duy nhất một lần bắn (tránh double-fire touch/click)
    const handlePointerDown = (event: PointerEvent) => {
      if (event.pointerType === 'mouse' && event.button !== 0) return;

      const target = event.target;
      if (target instanceof Element && target.closest(INTERACTIVE_SELECTOR)) {
        return;
      }

      launchRocketTo(event.clientX, event.clientY);
    };

    const scheduleTimeout = (fn: () => void, delayMs: number) => {
      const id = window.setTimeout(fn, delayMs);
      pendingTimeouts.push(id);
    };

    // Loạt pháo hoa mở màn nhẹ nhàng khi vừa bước sang năm mới
    scheduleTimeout(() => launchRocketTo(width * 0.28, height * 0.28, false), 180);
    scheduleTimeout(() => launchRocketTo(width * 0.72, height * 0.24, true), 650);
    scheduleTimeout(() => launchRocketTo(width * 0.5, height * 0.18, false), 1150);

    // Thỉnh thoảng bắn nhẹ một quả nền nếu bầu trời vắng và tab đang mở
    const ambientInterval = window.setInterval(() => {
      if (document.visibilityState !== 'visible') return;
      if (rockets.length < 2 && particles.length < 130) {
        const x = width * (0.15 + Math.random() * 0.7);
        const y = height * (0.16 + Math.random() * 0.3);
        launchRocketTo(x, y);
      }
    }, 3200);

    const step = (now: number) => {
      if (document.visibilityState === 'hidden') {
        rafId = null;
        return;
      }

      const rawDt = (now - lastTime) / 16.6667;
      lastTime = now;
      const dt = Math.min(2.2, Math.max(0.5, rawDt));

      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = 'lighter';

      // Cập nhật rockets
      for (let i = rockets.length - 1; i >= 0; i -= 1) {
        const r = rockets[i];
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 6) r.trail.shift();

        r.x += r.vx * dt;
        r.y += r.vy * dt;

        if (r.trail.length > 1) {
          ctx.beginPath();
          ctx.moveTo(r.trail[0].x, r.trail[0].y);
          for (let j = 1; j < r.trail.length; j += 1) {
            ctx.lineTo(r.trail[j].x, r.trail[j].y);
          }
          ctx.strokeStyle = r.hue;
          ctx.lineWidth = 2;
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.3, 0, Math.PI * 2);
        ctx.fillStyle = '#FFF9EC';
        ctx.fill();

        if (r.y <= r.targetY) {
          explode(r.targetX, r.targetY, r.isHeart);
          rockets.splice(i, 1);
        }
      }

      // Cập nhật particles
      for (let i = particles.length - 1; i >= 0; i -= 1) {
        const p = particles[i];
        const dragFactor = Math.pow(p.drag, dt);
        p.vx *= dragFactor;
        p.vy = p.vy * dragFactor + p.gravity * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.alpha -= p.decay * dt;

        if (p.alpha <= 0.02) {
          particles.splice(i, 1);
          continue;
        }

        const flicker = p.twinkle ? 0.65 + Math.random() * 0.35 : 1;
        ctx.globalAlpha = Math.max(0, p.alpha * flicker);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
      rafId = window.requestAnimationFrame(step);
    };

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        lastTime = performance.now();
        if (rafId === null) {
          rafId = window.requestAnimationFrame(step);
        }
      } else if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    rafId = window.requestAnimationFrame(step);
    window.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.clearInterval(ambientInterval);
      pendingTimeouts.forEach((id) => window.clearTimeout(id));
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 block h-full w-full"
    />
  );
}
