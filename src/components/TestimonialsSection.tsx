import { CLIENT_REVIEWS } from '../data/salonData';
import { RevealBlock, WordReveal } from './MotionPrimitives';
import { SparkleAccent } from './SalonArt';
import { MadeForYouSticker } from './SalonStickers';
import {
  BeautyIllustration,
  FloralDecoration,
  WatercolorBackground,
} from './WatercolorBackground';

export function TestimonialsSection() {
  const [featuredReview, ...secondaryReviews] = CLIENT_REVIEWS;

  return (
    <section
      aria-label="Guest reviews"
      className="relative overflow-hidden border-t border-[var(--color-border)] bg-[var(--color-light-lilac)] py-[var(--section-pad-y)] text-[var(--color-deep-violet)]"
    >
      <WatercolorBackground variant="lavender" className="opacity-75" />

      <div className="relative z-10 mx-auto max-w-[var(--container-max)] px-5 sm:px-8 lg:px-14">
        <div className="flex flex-col gap-4 border-b border-[var(--color-border)] pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-2.5 text-[var(--color-orchid-hover)]">
              <SparkleAccent className="size-4" />
              <span className="text-xs font-bold tracking-[0.16em] uppercase">Guest Voices</span>
            </div>
            <h2 className="heading-display mt-2 font-bold leading-[0.98] tracking-[-0.03em] text-[var(--color-deep-violet)]">
              <WordReveal
                words={[
                  { text: 'Trusted' },
                  { text: 'across' },
                  {
                    text: 'generations.',
                    italic: true,
                    className: 'font-italic text-[var(--color-dusty-rose-aa)]',
                  },
                ]}
              />
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <MadeForYouSticker className="hidden sm:inline-flex" />
            <div className="flex items-baseline gap-3">
              <span className="font-display text-4xl font-bold tabular-nums text-[var(--color-deep-violet)]">
                4.9 / 5
              </span>
              <span className="text-xs font-bold leading-tight text-[var(--color-ink-muted)]">
                Local guest rating
                <br />
                Families &amp; Bridal Studio
              </span>
            </div>
          </div>
        </div>

        {/* Expressive Typography Quote Layout */}
        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:items-start">
          <RevealBlock className="lg:col-span-7">
            <blockquote className="relative">
              <div className="flex items-center justify-between">
                <span
                  aria-hidden="true"
                  className="font-italic block text-8xl font-semibold italic leading-none text-[var(--color-dusty-rose)]"
                >
                  “
                </span>
                <BeautyIllustration tool="mirror" className="h-16 w-12 opacity-80" />
              </div>

              <p className="font-italic heading-quote -mt-6 font-medium italic leading-[1.28] text-[var(--color-deep-violet)]">
                {featuredReview.quote}
              </p>

              <footer className="mt-8 flex items-center justify-between gap-4 border-t border-[var(--color-border)] pt-5">
                <div>
                  <span className="block text-sm font-extrabold uppercase tracking-[0.08em] text-[var(--color-deep-violet)]">
                    {featuredReview.guest}
                  </span>
                  <span className="mt-0.5 block text-xs font-bold text-[var(--color-orchid-hover)]">
                    {featuredReview.visitType} · {featuredReview.rating} ★
                  </span>
                </div>
                <FloralDecoration className="size-16 opacity-90" />
              </footer>
            </blockquote>
          </RevealBlock>

          <div className="divide-y divide-[var(--color-border)] lg:col-span-5 lg:border-l lg:border-[var(--color-border)] lg:pl-10">
            {secondaryReviews.map((review, idx) => (
              <RevealBlock
                key={review.id}
                delayMs={(idx + 1) * 90}
                className="py-7 first:pt-0 last:pb-0"
              >
                <blockquote>
                  <div className="flex items-center justify-between text-xs font-bold text-[var(--color-orchid-hover)]">
                    <span className="tracking-[0.08em] uppercase">{review.visitType}</span>
                    <span className="tabular-nums">{review.rating} ★</span>
                  </div>
                  <p className="font-italic mt-3 text-2xl font-medium italic leading-relaxed text-[var(--color-deep-violet)]">
                    “{review.quote}”
                  </p>
                  <footer className="mt-4 text-xs font-extrabold tracking-[0.08em] uppercase text-[var(--color-ink-muted)]">
                    {review.guest}
                  </footer>
                </blockquote>
              </RevealBlock>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
