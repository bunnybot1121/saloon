import { cn } from '../utils/cn';

interface StickerProps {
  className?: string;
  style?: React.CSSProperties;
}

const BASE = '/assets/beauty-editorial/stickers';

/** 1. "Your Beauty Edit" — Hero scalloped die-cut sticker with pink satin ribbon */
export function YourBeautyEditSticker({ className, style }: StickerProps) {
  return (
    <img
      src={`${BASE}/your-beauty-edit.webp`}
      alt=""
      aria-hidden="true"
      data-sticker="your-beauty-edit"
      style={style}
      decoding="async"
      className={cn(
        'pointer-events-none h-auto w-28 select-none object-contain -rotate-3 drop-shadow-[0_10px_20px_rgba(48,36,63,0.16)] sm:w-32',
        className,
      )}
    />
  );
}

/** 2. "Good Hair Day" — Deep Plum scalloped seal sticker with pink satin bow */
export function GoodHairDaySticker({ className, style }: StickerProps) {
  return (
    <img
      src={`${BASE}/good-hair-day.webp`}
      alt=""
      aria-hidden="true"
      data-sticker="good-hair-day"
      style={style}
      decoding="async"
      className={cn(
        'pointer-events-none h-auto w-28 select-none object-contain rotate-2 drop-shadow-[0_10px_22px_rgba(48,36,63,0.2)] sm:w-32',
        className,
      )}
    />
  );
}

/** 3. "A Little Self-Love" — Soft baby-pink watercolor cloud sticker */
export function SelfLoveSticker({ className, style }: StickerProps) {
  return (
    <img
      src={`${BASE}/a-little-self-love.webp`}
      alt=""
      aria-hidden="true"
      data-sticker="a-little-self-love"
      style={style}
      loading="lazy"
      decoding="async"
      className={cn(
        'pointer-events-none h-auto w-48 select-none object-contain -rotate-2 drop-shadow-[0_10px_18px_rgba(89,37,79,0.14)] sm:w-56',
        className,
      )}
    />
  );
}

/** 4. "Beauty Begins with You" — Lavender oval die-cut sticker with pink lily */
export function BeautyBeginsWithYouSticker({ className, style }: StickerProps) {
  return (
    <img
      src={`${BASE}/beauty-begins-with-you.webp`}
      alt=""
      aria-hidden="true"
      data-sticker="beauty-begins-with-you"
      style={style}
      loading="lazy"
      decoding="async"
      className={cn(
        'pointer-events-none h-auto w-44 select-none object-contain -rotate-2 drop-shadow-[0_10px_18px_rgba(89,37,79,0.14)] sm:w-52',
        className,
      )}
    />
  );
}

/** 5. "Your Beauty Space" — Blush scalloped seal sticker */
export function YourBeautySpaceSticker({ className, style }: StickerProps) {
  return (
    <img
      src={`${BASE}/your-beauty-space.webp`}
      alt=""
      aria-hidden="true"
      data-sticker="your-beauty-space"
      style={style}
      loading="lazy"
      decoding="async"
      className={cn(
        'pointer-events-none h-auto w-28 select-none object-contain rotate-3 drop-shadow-[0_10px_18px_rgba(89,37,79,0.14)] sm:w-32',
        className,
      )}
    />
  );
}

/** 6. "Make Time for You" — Lavender scalloped cloud sticker */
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

/** 7. "Your Moment at LM Studio" — Pink scalloped editorial sticker */
export function YourMomentSticker({ className, style }: StickerProps) {
  return (
    <img
      src={`${BASE}/your-moment-lm-studio.webp`}
      alt=""
      aria-hidden="true"
      data-sticker="your-moment-at-lm-studio"
      style={style}
      loading="lazy"
      decoding="async"
      className={cn(
        'pointer-events-none h-auto w-40 select-none object-contain -rotate-2 drop-shadow-[0_10px_18px_rgba(89,37,79,0.14)] sm:w-48',
        className,
      )}
    />
  );
}

/** 8. "Glam Day" — Baby-pink cloud script sticker */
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

/** 9. "Refresh, Restyle, Renew" — Lavender satin banner sticker */
export function RefreshRestyleRenewSticker({ className, style }: StickerProps) {
  return (
    <img
      src={`${BASE}/refresh-restyle-renew.webp`}
      alt=""
      aria-hidden="true"
      data-sticker="refresh-restyle-renew"
      style={style}
      loading="lazy"
      decoding="async"
      className={cn(
        'pointer-events-none h-auto w-48 select-none object-contain rotate-2 drop-shadow-[0_10px_18px_rgba(48,36,63,0.14)] sm:w-56',
        className,
      )}
    />
  );
}

/** 10. "Confidence Looks Good on You" — Baby-pink watercolor cloud sticker */
export function ConfidenceLooksGoodSticker({ className, style }: StickerProps) {
  return (
    <img
      src={`${BASE}/confidence-looks-good.webp`}
      alt=""
      aria-hidden="true"
      data-sticker="confidence-looks-good"
      style={style}
      loading="lazy"
      decoding="async"
      className={cn(
        'pointer-events-none h-auto w-44 select-none object-contain -rotate-2 drop-shadow-[0_10px_18px_rgba(89,37,79,0.14)] sm:w-52',
        className,
      )}
    />
  );
}

/** 11. "Made for You" — Lavender oval badge sticker */
export function MadeForYouSticker({ className, style }: StickerProps) {
  return (
    <img
      src={`${BASE}/made-for-you.webp`}
      alt=""
      aria-hidden="true"
      data-sticker="made-for-you"
      style={style}
      loading="lazy"
      decoding="async"
      className={cn(
        'pointer-events-none h-auto w-36 select-none object-contain rotate-3 drop-shadow-[0_8px_16px_rgba(48,36,63,0.15)] sm:w-44',
        className,
      )}
    />
  );
}

/** 12. "Salon Experience" — Lavender-pink painted brushstroke sticker */
export function SalonExperienceSticker({ className, style }: StickerProps) {
  return (
    <img
      src={`${BASE}/salon-experience.webp`}
      alt=""
      aria-hidden="true"
      data-sticker="salon-experience"
      style={style}
      loading="lazy"
      decoding="async"
      className={cn(
        'pointer-events-none h-auto w-44 select-none object-contain -rotate-2 drop-shadow-[0_10px_18px_rgba(48,36,63,0.14)] sm:w-52',
        className,
      )}
    />
  );
}

/** 13. "Book Your Chair" — Interactive or decorative Deep Plum ribbon sticker */
export function BookYourChairRibbon({
  className,
  style,
  onClick,
}: StickerProps & { onClick?: () => void }) {
  const imgEl = (
    <img
      src={`${BASE}/book-your-chair-ribbon.webp`}
      alt={onClick ? 'Book your chair at LM Studio' : ''}
      className="h-auto w-48 object-contain sm:w-52"
    />
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        style={style}
        aria-label="Book your chair appointment"
        className={cn(
          'salon-control inline-flex cursor-pointer items-center justify-center rounded-xl rotate-2 drop-shadow-[0_10px_20px_rgba(48,36,63,0.2)] hover:rotate-0 hover:scale-[1.04]',
          className,
        )}
      >
        {imgEl}
      </button>
    );
  }

  return (
    <div
      data-sticker="book-your-chair"
      style={style}
      aria-hidden="true"
      className={cn(
        'pointer-events-none inline-flex select-none rotate-2 drop-shadow-[0_10px_20px_rgba(48,36,63,0.16)]',
        className,
      )}
    >
      {imgEl}
    </div>
  );
}
