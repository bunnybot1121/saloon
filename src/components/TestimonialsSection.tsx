import { CLIENT_REVIEWS } from '../data/salonData';
import { RevealBlock, WordReveal } from './MotionPrimitives';
import { FloralDoodle, MirrorDoodle, SparkleAccent } from './SalonArt';

export function TestimonialsSection() {
  const [featuredReview, ...secondaryReviews] = CLIENT_REVIEWS;

  return (
    <section
      aria-label="Guest reviews"
      className="relative border-t border-[var(--color-border)] bg-[var(--color-petal-tint)] py-[var(--section-pad-y)] text-[var(--color-cherry)]"
    >
      <div className="mx-auto max-w-[var(--container-max)] px-5 sm:px-8 lg:px-14">
        <div className="flex flex-col gap-4 border-b border-[var(--color-border)] pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-2.5 text-[var(--color-coral-btn)]">
              <SparkleAccent className="size-4" />
              <span className="text-xs font-bold tracking-[0.16em] uppercase">
                Guest Voices
              </span>
            </div>
            <h2 className="heading-display mt-2 font-extrabold leading-[0.98] tracking-[-0.03em] text-[var(--color-cherry)]">
              <WordReveal
                words={[
                  { text: 'Trusted' },
                  { text: 'across' },
                  { text: 'generations.', italic: true, className: 'text-[var(--color-teal)]' },
                ]}
              />
            </h2>
          </div>

          <div className="flex items-baseline gap-3">
            <span className="font-display text-4xl font-bold tabular-nums text-[var(--color-cherry)]">
              4.9 / 5
            </span>
            <span className="text-xs font-bold leading-tight text-[var(--color-ink-muted)]">
              Local guest rating
              <br />
              Families &amp; Bridal Studio
            </span>
          </div>
        </div>

        {/* Featured Quotation + Secondary Voices */}
        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:items-start">
          <RevealBlock className="lg:col-span-7">
            <blockquote className="relative">
              <div className="flex items-center justify-between">
                <span
                  aria-hidden="true"
                  className="font-display block text-7xl font-bold leading-none text-[var(--color-coral)]"
                >
                  “
                </span>
                <MirrorDoodle className="h-10 w-6 text-[var(--color-teal)]/55" />
              </div>
              <p className="font-display heading-quote -mt-4 font-medium italic leading-[1.28] text-[var(--color-cherry)]">
                {featuredReview.quote}
              </p>
              <footer className="mt-8 flex items-center justify-between gap-4 border-t border-[var(--color-border)] pt-5">
                <div>
                  <span className="block text-sm font-extrabold uppercase tracking-[0.08em] text-[var(--color-cherry)]">
                    {featuredReview.guest}
                  </span>
                  <span className="mt-0.5 block text-xs font-bold text-[var(--color-teal)]">
                    {featuredReview.visitType} · {featuredReview.rating} ★
                  </span>
                </div>
                <FloralDoodle className="size-10 text-[var(--color-coral)]/85" />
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
                  <div className="flex items-center justify-between text-xs font-bold text-[var(--color-coral-btn)]">
                    <span className="tracking-[0.08em] uppercase">{review.visitType}</span>
                    <span className="tabular-nums">{review.rating} ★</span>
                  </div>
                  <p className="font-display mt-3 text-xl font-medium leading-relaxed text-[var(--color-cherry)] sm:text-2xl">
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
