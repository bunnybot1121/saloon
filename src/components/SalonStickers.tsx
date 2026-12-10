import { cn } from '../utils/cn';

interface StickerProps {
  className?: string;
  style?: React.CSSProperties;
}

/**
 * 1. "Good Hair Day" — Vintage beauty campaign starburst seal
 * Purpose: Reinforces opening hero message in Zone A
 */
export function GoodHairDaySticker({ className, style }: StickerProps) {
  return (
    <div
      style={style}
      aria-hidden="true"
      className={cn(
        'pointer-events-none relative inline-flex size-20 select-none items-center justify-center transition-transform duration-300 sm:size-24',
        className,
      )}
    >
      <svg viewBox="0 0 120 120" className="absolute inset-0 size-full text-[var(--color-butter)]">
        <path
          d="M60 4 L71 19 L89 12 L91 31 L110 35 L101 52 L116 66 L99 77 L105 95 L86 96 L81 114 L64 104 L49 116 L40 99 L21 102 L22 83 L5 74 L17 58 L7 41 L25 34 L25 15 L44 21 Z"
          fill="currentColor"
          stroke="var(--color-cherry)"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
      <span className="relative z-10 -rotate-6 text-center font-display text-[11px] font-bold italic leading-[1.05] text-[var(--color-cherry)] sm:text-xs">
        Good
        <br />
        Hair Day
      </span>
    </div>
  );
}

/**
 * 2. "A Little Self-Love" — Hand-cut editorial ribbon tag
 * Purpose: Supports Welcome section philosophy
 */
export function SelfLoveSticker({ className, style }: StickerProps) {
  return (
    <div
      style={style}
      aria-hidden="true"
      className={cn(
        'pointer-events-none inline-flex -rotate-2 select-none items-center gap-2 rounded-full border border-[var(--color-cherry)] bg-[var(--color-butter)] px-4 py-1.5 text-[11px] font-extrabold tracking-[0.12em] uppercase text-[var(--color-cherry)] shadow-[var(--shadow-soft)]',
        className,
      )}
    >
      <svg viewBox="0 0 20 20" className="size-3.5 text-[var(--color-coral)]" fill="currentColor">
        <path d="M10 17.2s-6.5-4.1-6.5-8.9A3.8 3.8 0 0 1 10 5.8a3.8 3.8 0 0 1 6.5 2.5c0 4.8-6.5 8.9-6.5 8.9Z" />
      </svg>
      <span>A Little Self-Love</span>
    </div>
  );
}

/**
 * 3. "Made for You" — Curved circular beauty editorial stamp
 * Purpose: Supports Salon Experience & Stylist Craft section
 */
export function MadeForYouSticker({ className, style }: StickerProps) {
  return (
    <div
      style={style}
      aria-hidden="true"
      className={cn(
        'pointer-events-none relative inline-flex size-24 select-none items-center justify-center rounded-full border border-[var(--color-cherry)] bg-[var(--color-lilac)]/90 text-[var(--color-cherry)] shadow-[var(--shadow-soft)]',
        className,
      )}
    >
      <svg viewBox="0 0 100 100" className="size-full">
        <defs>
          <path id="lm-stamp-circle" d="M 50,50 m -34,0 a 34,34 0 1,1 68,0 a 34,34 0 1,1 -68,0" />
        </defs>
        <text
          fill="currentColor"
          fontSize="9.5"
          fontWeight="800"
          letterSpacing="2.2"
          className="uppercase"
        >
          <textPath href="#lm-stamp-circle" startOffset="0%">
            MADE FOR YOU · LM STUDIO ·
          </textPath>
        </text>
      </svg>
      <span className="absolute font-display text-sm font-bold italic text-[var(--color-cherry)]">
        Crafted
      </span>
    </div>
  );
}

/**
 * 4. "Make Time for You" — Interactive-accent hand-cut ticket sticker
 * Purpose: Accompanies the Appointment booking CTA
 */
export function MakeTimeSticker({ className, style }: StickerProps) {
  return (
    <div
      style={style}
      aria-hidden="true"
      className={cn(
        'pointer-events-none inline-flex rotate-3 select-none items-center gap-2 rounded-lg border border-dashed border-[var(--color-cherry)] bg-[var(--color-butter)] px-3.5 py-1.5 font-display text-sm font-bold italic text-[var(--color-cherry)] shadow-md',
        className,
      )}
    >
      <span>Make Time for You</span>
      <svg viewBox="0 0 24 24" className="size-3.5 text-[var(--color-coral-btn)]" fill="currentColor">
        <path d="M12 1l2.4 7.6L22 11l-7.6 2.4L12 21l-2.4-7.6L2 11l7.6-2.4z" />
      </svg>
    </div>
  );
}
