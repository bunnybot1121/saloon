import { FEATURED_BOOKING_SERVICES, STUDIO_INFO, type SalonService } from '../data/salonData';
import { MagneticButton, RevealBlock, WordReveal } from './MotionPrimitives';
import { BotanicalSprig, BrushUnderline, ScissorsDoodle } from './SalonArt';
import { MakeTimeSticker } from './SalonStickers';

interface VisitSectionProps {
  onOpenBooking: (service?: SalonService) => void;
}

export function VisitSection({ onOpenBooking }: VisitSectionProps) {
  const whatsappUrl = `https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hello LM Studio Family Salon, I would like to inquire about booking an appointment.',
  )}`;

  return (
    <section
      id="visit-studio"
      aria-label="Appointment booking, studio hours, and location"
      className="relative scroll-mt-16 bg-[var(--color-cherry)] py-[var(--section-pad-y)] text-[var(--color-cream)]"
    >
      <div className="mx-auto max-w-[var(--container-max)] px-5 sm:px-8 lg:px-14">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          {/* Left 7 Cols: Black Cherry Finale Headline & Purposeful Sticker */}
          <div className="lg:col-span-7">
            <div className="mb-4 flex flex-wrap items-center gap-4">
              <MakeTimeSticker />
              <ScissorsDoodle className="size-6 text-[var(--color-butter)]" />
            </div>

            <h2 className="heading-hero mt-2 font-extrabold leading-[0.94] tracking-[-0.03em] text-[var(--color-cream)]">
              <WordReveal
                words={[{ text: 'Your' }, { text: 'good' }, { text: 'hair' }, { text: 'day' }]}
              />
              <span className="mt-1 block">
                <span className="relative inline-block font-display font-semibold italic text-[var(--color-butter)]">
                  starts here.
                  <BrushUnderline className="-bottom-1.5 left-0 h-3.5 w-full text-[var(--color-coral)]" />
                </span>
              </span>
            </h2>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--color-on-dark-muted)] sm:text-lg">
              Choose a treatment below or reserve directly with our reception desk. Walk-ins are
              warmly welcomed; pre-booked chairs are prioritized Tuesday through Sunday.
            </p>

            {/* Quick Treatment Shortcuts */}
            <div className="mt-6 flex flex-wrap gap-2.5">
              {FEATURED_BOOKING_SERVICES.map((service) => (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => onOpenBooking(service)}
                  className="salon-control min-h-[42px] cursor-pointer rounded-full border border-[var(--color-border-light)] px-4 text-xs font-bold text-[var(--color-cream)] hover:border-[var(--color-butter)] hover:bg-[var(--color-butter)] hover:text-[var(--color-cherry)]"
                >
                  {service.shortLabel} · ₹{service.priceInr.toLocaleString('en-IN')}
                </button>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <MagneticButton
                type="button"
                onClick={() => onOpenBooking()}
                className="inline-flex min-h-[52px] items-center gap-2.5 rounded-full bg-[var(--color-coral-btn)] px-8 text-xs font-bold tracking-[0.1em] uppercase text-[var(--color-cream)] hover:bg-[var(--color-butter)] hover:text-[var(--color-cherry)]"
              >
                <span>Book Online Appointment</span>
                <svg
                  viewBox="0 0 24 24"
                  className="size-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14" />
                  <path d="m13 6 6 6-6 6" />
                </svg>
              </MagneticButton>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link min-h-[44px] text-xs font-bold tracking-[0.12em] uppercase text-[var(--color-butter)] hover:text-[var(--color-petal)]"
              >
                Message on WhatsApp →
              </a>
            </div>
          </div>

          {/* Right 5 Cols: Ruled Studio Location, Hours & Reception */}
          <RevealBlock className="lg:col-span-5 lg:border-l lg:border-[var(--color-border-light)] lg:pl-12">
            <div className="divide-y divide-[var(--color-border-light)]">
              <div className="pb-6">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold tracking-[0.14em] uppercase text-[var(--color-butter)]">
                    Studio Hours
                  </span>
                  <BotanicalSprig className="size-7 text-[var(--color-petal)]/80" />
                </div>
                <p className="font-display mt-2 text-2xl font-bold text-[var(--color-cream)]">
                  {STUDIO_INFO.hours}
                </p>
                <p className="mt-1 text-sm text-[var(--color-on-dark-muted)]">
                  {STUDIO_INFO.closedNote}
                </p>
              </div>

              <div className="py-6">
                <span className="text-xs font-bold tracking-[0.14em] uppercase text-[var(--color-butter)]">
                  Studio Address
                </span>
                <p className="mt-2 text-sm leading-relaxed font-medium text-[var(--color-cream)]">
                  {STUDIO_INFO.address}
                </p>
                <a
                  href={STUDIO_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link mt-3 min-h-[44px] text-xs font-bold tracking-[0.1em] uppercase text-[var(--color-petal)] hover:text-[var(--color-butter)]"
                >
                  Open Directions in Google Maps →
                </a>
              </div>

              <div className="pt-6">
                <span className="text-xs font-bold tracking-[0.14em] uppercase text-[var(--color-butter)]">
                  Direct Reception
                </span>
                <div className="mt-2 flex flex-wrap items-center gap-6">
                  <a
                    href={`tel:${STUDIO_INFO.phone.replace(/\s+/g, '')}`}
                    className="editorial-link min-h-[44px] font-display text-2xl font-bold text-[var(--color-cream)] hover:text-[var(--color-butter)]"
                  >
                    {STUDIO_INFO.phone}
                  </a>
                  <a
                    href={`mailto:${STUDIO_INFO.email}`}
                    className="editorial-link min-h-[44px] text-xs font-semibold text-[var(--color-on-dark-muted)] hover:text-[var(--color-cream)]"
                  >
                    {STUDIO_INFO.email}
                  </a>
                </div>
              </div>
            </div>
          </RevealBlock>
        </div>
      </div>
    </section>
  );
}
