import { FEATURED_BOOKING_SERVICES, STUDIO_INFO, type SalonService } from '../data/salonData';
import { MagneticButton, RevealBlock, WordReveal } from './MotionPrimitives';
import { BrushUnderline } from './SalonArt';
import { BookYourChairRibbon, MakeTimeSticker } from './SalonStickers';
import { FloralDecoration, WatercolorBackground } from './WatercolorBackground';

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
      className="relative scroll-mt-24 overflow-hidden bg-[var(--color-deep-plum)] py-[var(--section-pad-y)] text-[var(--color-soft-white)]"
    >
      {/* Translucent lavender & blush atmospheric mist inside Deep Plum finale */}
      <WatercolorBackground variant="lavender" className="opacity-20" />
      <FloralDecoration className="pointer-events-none absolute -bottom-10 -left-10 hidden size-52 opacity-25 lg:block" />

      <div className="relative z-10 mx-auto max-w-[var(--container-max)] px-5 sm:px-8 lg:px-14">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          {/* Left 7 Cols: Rich Deep Plum Editorial Headline + Stickers + Primary Booking Action */}
          <div className="lg:col-span-7">
            <div className="mb-5 flex flex-wrap items-center gap-4">
              <MakeTimeSticker />
              <BookYourChairRibbon onClick={() => onOpenBooking()} />
            </div>

            <h2 className="heading-hero mt-2 font-bold leading-[0.95] tracking-[-0.03em] text-[var(--color-soft-white)]">
              <WordReveal
                words={[{ text: 'Ready' }, { text: 'for' }, { text: 'your' }]}
              />
              <span className="mt-1 block">
                <span className="font-italic relative inline-block font-semibold italic text-[var(--color-baby-pink)]">
                  good hair day?
                  <BrushUnderline className="-bottom-1.5 left-0 h-3 w-full text-[var(--color-lavender)]" />
                </span>
              </span>
            </h2>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--color-on-dark-muted)] sm:text-lg">
              Choose a signature treatment below or reserve directly with our reception desk.
              Walk-ins are warmly welcomed; pre-booked chairs are prioritized Tuesday through
              Sunday.
            </p>

            {/* Quick Treatment Shortcuts */}
            <div className="mt-6 flex flex-wrap gap-2.5">
              {FEATURED_BOOKING_SERVICES.map((service) => (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => onOpenBooking(service)}
                  className="salon-control min-h-[42px] cursor-pointer rounded-full border border-[var(--color-border-light)] px-4 text-xs font-semibold text-[var(--color-soft-white)] hover:border-[var(--color-baby-pink)] hover:bg-[var(--color-baby-pink)] hover:text-[var(--color-deep-plum)]"
                >
                  {service.shortLabel} · ₹{service.priceInr.toLocaleString('en-IN')}
                </button>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <MagneticButton
                type="button"
                onClick={() => onOpenBooking()}
                className="inline-flex min-h-[52px] items-center gap-2.5 rounded-full bg-[var(--color-soft-white)] px-8 text-sm font-bold text-[var(--color-deep-plum)] shadow-[var(--shadow-soft)] hover:bg-[var(--color-baby-pink)]"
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
                className="editorial-link min-h-[44px] text-sm font-semibold text-[var(--color-baby-pink)] hover:text-[var(--color-soft-white)]"
              >
                Message on WhatsApp →
              </a>
            </div>
          </div>

          {/* Right 5 Cols: Seamless Editorial Portrait + Ruled Hours & Reception */}
          <RevealBlock className="lg:col-span-5 lg:border-l lg:border-[var(--color-border-light)] lg:pl-12">
            <div className="mb-6 flex items-end justify-between gap-4">
              <img
                src="/assets/beauty-editorial/portraits/portrait-editorial-glam.webp"
                alt="Soft watercolor editorial portrait representing calm confidence"
                loading="lazy"
                decoding="async"
                className="h-36 w-auto object-contain drop-shadow-[0_12px_24px_rgba(255,249,252,0.14)]"
              />
              <p className="font-italic text-right text-lg italic text-[var(--color-baby-pink)]">
                Tuesday through Sunday,
                <br />
                at your calm pace.
              </p>
            </div>

            <div className="divide-y divide-[var(--color-border-light)]">
              <div className="pb-5">
                <span className="text-xs font-bold tracking-[0.14em] uppercase text-[var(--color-lavender)]">
                  Studio Hours
                </span>
                <p className="font-display mt-2 text-2xl font-bold text-[var(--color-soft-white)]">
                  {STUDIO_INFO.hours}
                </p>
                <p className="mt-1 text-sm text-[var(--color-on-dark-muted)]">
                  {STUDIO_INFO.closedNote}
                </p>
              </div>

              <div className="py-5">
                <span className="text-xs font-bold tracking-[0.14em] uppercase text-[var(--color-lavender)]">
                  Studio Address
                </span>
                <p className="mt-2 text-sm leading-relaxed font-medium text-[var(--color-soft-white)]">
                  {STUDIO_INFO.address}
                </p>
                <a
                  href={STUDIO_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link mt-3 min-h-[44px] text-xs font-bold tracking-[0.1em] uppercase text-[var(--color-baby-pink)] hover:text-[var(--color-soft-white)]"
                >
                  Open Directions in Google Maps →
                </a>
              </div>

              <div className="pt-5">
                <span className="text-xs font-bold tracking-[0.14em] uppercase text-[var(--color-lavender)]">
                  Direct Reception
                </span>
                <div className="mt-2 flex flex-wrap items-center gap-6">
                  <a
                    href={`tel:${STUDIO_INFO.phone.replace(/\s+/g, '')}`}
                    className="editorial-link min-h-[44px] font-display text-2xl font-bold text-[var(--color-soft-white)] hover:text-[var(--color-baby-pink)]"
                  >
                    {STUDIO_INFO.phone}
                  </a>
                  <a
                    href={`mailto:${STUDIO_INFO.email}`}
                    className="editorial-link min-h-[44px] text-xs font-semibold text-[var(--color-on-dark-muted)] hover:text-[var(--color-soft-white)]"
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
