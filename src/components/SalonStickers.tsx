import { cn } from '../utils/cn';

interface StickerProps {
  className?: string;
  style?: React.CSSProperties;
}

const BASE = '/assets/beauty-editorial/stickers';

/** 1. "Glam Day" — Baby-pink cloud script sticker for Gallery */
export function GlamDaySticker({ className, style }: StickerProps) {
  return (
    <img
      src={`${BASE}/glam-day.webp`}
      alt=""
      aria-hidden="true"
      data-sticker="glam-day"
      style={style}
      loading="lazy"
      decoding="async"
      className={cn(
        'pointer-events-none h-auto w-36 select-none object-contain -rotate-3 drop-shadow-[0_10px_18px_rgba(89,37,79,0.14)] sm:w-44',
        className,
      )}
    />
  );
}

/** 2. "Make Time for You" — Lavender scalloped cloud sticker for Appointment finale */
export function MakeTimeSticker({ className, style }: StickerProps) {
  return (
    <img
      src={`${BASE}/make-time-for-you.webp`}
      alt=""
      aria-hidden="true"
      data-sticker="make-time-for-you"
      style={style}
      loading="lazy"
      decoding="async"
      className={cn(
        'pointer-events-none h-auto w-44 select-none object-contain -rotate-3 drop-shadow-[0_10px_20px_rgba(48,36,63,0.18)] sm:w-48',
        className,
      )}
    />
  );
}
