import { useEffect, useRef } from 'react';
import { TOTAL_FRAMES } from '../data/salonData';
import { getNearestBitmap } from '../hooks/useFramePreloader';

interface ScrollCanvasProps {
  framesRef: React.MutableRefObject<(ImageBitmap | null)[]>;
  progressRef: React.MutableRefObject<number>;
  ready: boolean;
}

interface CameraKeyframe {
  progress: number;
  cx: number; // Normalized focal X in source frame (0..1)
  cy: number; // Normalized focal Y in source frame (0..1)
  cw: number; // Normalized crop width (0..1)
  ch: number; // Normalized crop height (0..1)
}

/* Calibrated per-stage camera keyframes compensating for left blank paper
   while preserving 100% of signage at 0% and anchoring architectural landmarks */
const CAMERA_KEYFRAMES: CameraKeyframe[] = [
  { progress: 0.0, cx: 0.625, cy: 0.5, cw: 0.55, ch: 1.0 },
  { progress: 0.2, cx: 0.615, cy: 0.5, cw: 0.55, ch: 0.98 },
  { progress: 0.32, cx: 0.595, cy: 0.52, cw: 0.56, ch: 0.96 },
  { progress: 0.45, cx: 0.575, cy: 0.54, cw: 0.58, ch: 0.95 },
  { progress: 0.6, cx: 0.56, cy: 0.52, cw: 0.64, ch: 0.96 },
  { progress: 0.72, cx: 0.59, cy: 0.5, cw: 0.68, ch: 0.98 },
  { progress: 0.85, cx: 0.64, cy: 0.5, cw: 0.66, ch: 0.96 },
  { progress: 1.0, cx: 0.65, cy: 0.48, cw: 0.68, ch: 0.96 },
];

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function easeInOutQuad(t: number): number {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

function getCameraAtProgress(p: number): { cx: number; cy: number; cw: number; ch: number } {
  const clamped = Math.max(0, Math.min(1, p));
  for (let i = 0; i < CAMERA_KEYFRAMES.length - 1; i += 1) {
    const k0 = CAMERA_KEYFRAMES[i];
    const k1 = CAMERA_KEYFRAMES[i + 1];
    if (clamped >= k0.progress && clamped <= k1.progress) {
      const span = Math.max(0.0001, k1.progress - k0.progress);
      const t = easeInOutQuad((clamped - k0.progress) / span);
      return {
        cx: lerp(k0.cx, k1.cx, t),
        cy: lerp(k0.cy, k1.cy, t),
        cw: lerp(k0.cw, k1.cw, t),
        ch: lerp(k0.ch, k1.ch, t),
      };
    }
  }
  const last = CAMERA_KEYFRAMES[CAMERA_KEYFRAMES.length - 1];
  return { cx: last.cx, cy: last.cy, cw: last.cw, ch: last.ch };
}

export function ScrollCanvas({ framesRef, progressRef, ready }: ScrollCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) {
      return;
    }

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) {
      return;
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const creamBg =
      getComputedStyle(document.documentElement).getPropertyValue('--color-soft-white').trim() ||
      '#FFF9FC';

    let stageW = container.clientWidth || 720;
    let stageH = container.clientHeight || 720;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const syncSize = () => {
      const rect = container.getBoundingClientRect();
      stageW = Math.max(1, Math.round(rect.width));
      stageH = Math.max(1, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(stageW * dpr);
      canvas.height = Math.round(stageH * dpr);
      canvas.style.width = '100%';
      canvas.style.height = '100%';

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
    };

    syncSize();

    let currentFrame = progressRef.current * (TOTAL_FRAMES - 1);
    let lastDrawnFrame = -1;
    let rafId = 0;

    const drawCameraFrame = (exactFrame: number, force = false) => {
      const clamped = Math.max(0, Math.min(TOTAL_FRAMES - 1, exactFrame));
      if (!force && Math.abs(clamped - lastDrawnFrame) < 0.008) {
        return;
      }

      const baseIdx = Math.floor(clamped);
      const nextIdx = Math.min(TOTAL_FRAMES - 1, baseIdx + 1);
      const frac = clamped - baseIdx;

      const baseBitmap = getNearestBitmap(framesRef.current, baseIdx);
      if (!baseBitmap) {
        return;
      }

      const nextBitmap = nextIdx !== baseIdx ? framesRef.current[nextIdx] : null;
      lastDrawnFrame = clamped;

      const iw = baseBitmap.width;
      const ih = baseBitmap.height;
      const normProgress = clamped / (TOTAL_FRAMES - 1);
      const cam = getCameraAtProgress(normProgress);

      // Compute normalized source crop bounded safely inside source image
      const sw = Math.min(iw, Math.round(iw * cam.cw));
      const sh = Math.min(ih, Math.round(ih * cam.ch));
      const sx = Math.max(0, Math.min(iw - sw, Math.round(iw * cam.cx - sw * 0.5)));
      const sy = Math.max(0, Math.min(ih - sh, Math.round(ih * cam.cy - sh * 0.5)));

      // Preserve exact source proportions inside the dedicated Zone C clipping viewport
      const scale = Math.min(stageW / sw, stageH / sh);
      const dw = sw * scale;
      const dh = sh * scale;
      const dx = (stageW - dw) * 0.5;
      const dy = (stageH - dh) * 0.5;

      ctx.globalAlpha = 1;
      ctx.fillStyle = creamBg;
      ctx.fillRect(0, 0, stageW, stageH);

      ctx.drawImage(baseBitmap, sx, sy, sw, sh, dx, dy, dw, dh);

      if (nextBitmap && frac > 0.02) {
        ctx.globalAlpha = frac;
        ctx.drawImage(nextBitmap, sx, sy, sw, sh, dx, dy, dw, dh);
        ctx.globalAlpha = 1;
      }
    };

    if (ready) {
      drawCameraFrame(currentFrame, true);
    }

    const resizeObserver = new ResizeObserver(() => {
      syncSize();
      drawCameraFrame(currentFrame, true);
    });
    resizeObserver.observe(container);

    const tick = () => {
      const targetFrame = progressRef.current * (TOTAL_FRAMES - 1);
      if (prefersReducedMotion) {
        currentFrame = targetFrame;
      } else {
        currentFrame += (targetFrame - currentFrame) * 0.22;
        if (Math.abs(targetFrame - currentFrame) < 0.015) {
          currentFrame = targetFrame;
        }
      }

      if (ready) {
        drawCameraFrame(currentFrame);
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
    };
  }, [framesRef, progressRef, ready]);

  return (
    <div
      ref={containerRef}
      data-slot="cinematic-animation-layer"
      className="relative h-full w-full bg-[var(--color-soft-white)]"
      aria-label="Watercolor architectural walkthrough of LM Studio Family Salon"
      role="img"
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
