import {
  FEATURED_BOOKING_SERVICES,
  SHOWCASE_STOPS,
  type SalonService,
} from '../data/salonData';
import { cn } from '../utils/cn';
import { MagneticButton } from './MotionPrimitives';
import {
  BotanicalSprig,
  BrushUnderline,
  FloralDoodle,
  MirrorDoodle,
  ScissorsDoodle,
} from './SalonArt';
import { GoodHairDaySticker } from './SalonStickers';
import { ScrollCanvas } from './ScrollCanvas';

interface WalkthroughSectionProps {
  walkthroughRef: React.RefObject<HTMLElement | null>;
  framesRef: React.MutableRefObject<(ImageBitmap | null)[]>;
  progressRef: React.MutableRefObject<number>;
  tourProgressBarRef: React.RefObject<HTMLDivElement | null>;
  ready: boolean;
  activeStageIndex: number;
  selectedService: SalonService;
  guestCount: number;
  onSelectService: (service: SalonService) => void;
  onChangeGuestCount: (nextCount: number) => void;
  onNavigateSection: (sectionId: string) => void;
  onOpenBooking: (service?: SalonService) => void;
}

export function WalkthroughSection({
  walkthroughRef,
  framesRef,
  progressRef,
  tourProgressBarRef,
  ready,
  activeStageIndex,
  selectedService,
  guestCount,
  onSelectService,
  onChangeGuestCount,
  onNavigateSection,
  onOpenBooking,
}: WalkthroughSectionProps) {
  const safeStageIndex = Math.max(0, Math.min(SHOWCASE_STOPS.length - 1, activeStageIndex));
  const activeStop = SHOWCASE_STOPS[safeStageIndex];
  const totalPrice = selectedService.priceInr * guestCount;
  const totalMinutes = selectedService.durationMins * guestCount;

  return (
    <section
      id="studio-tour"
      ref={walkthroughRef}
      aria-label="LM Studio cinematic scroll walkthrough"
      className="relative h-[440vh] w-full bg-[var(--color-cream)] lg:h-[520vh]"
    >
      {/* Layer 0–5: Pinned Full-Viewport Three-Zone Editorial Hero */}
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[var(--color-cream)]">
        {/* Subtle Left Edge Scroll Hairline (Desktop) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-4 top-1/2 z-30 hidden h-36 w-[2px] -translate-y-1/2 bg-[var(--color-border)] lg:block"
        >
          <div
            ref={tourProgressBarRef}
            className="w-full bg-[var(--color-coral)]"
            style={{ height: '0%', willChange: 'height' }}
          />
        </div>

        {/* Strict 3-Zone Responsive Layout:
            Mobile (<768): Stacked Vertical Regions (Artwork top 38dvh, Text below)
            Tablet (768-1023): 44vw Text | 4vw Safety | 52vw Cinematic Viewport
            Desktop (1024+): 40vw Text | 5vw Safety | 55vw Cinematic Viewport */}
        <div className="flex h-full w-full flex-col pt-[var(--header-height)] md:grid md:grid-cols-[44vw_4vw_52vw] md:items-center md:pt-0 lg:grid-cols-[40vw_5vw_55vw]">
          {/* LAYER 3 & 4: Stationary Editorial Typography & Purposeful Sticker (Zone A) */}
          <div className="relative z-20 order-2 flex flex-1 flex-col justify-center bg-[var(--color-cream)] px-5 pb-6 pt-2 sm:px-8 md:order-1 md:h-full md:py-20 md:pl-8 md:pr-0 lg:pl-14 lg:pr-0">
            {/* Beat 1 (0%–18%): Opening Campaign Composition */}
            {safeStageIndex === 0 && (
              <div
                style={{
                  opacity: 'var(--beat-alpha, 1)',
                  transform: 'translate3d(0, calc(var(--beat-y, 0) * 1px), 0)',
                }}
              >
                <div className="relative inline-block">
                  <GoodHairDaySticker
                    className="mb-3 hidden sm:inline-flex"
                    style={{
                      transform: 'rotate(calc(-6deg + var(--tour-p, 0) * 26deg))',
                    }}
                  />
                </div>

                <h1 className="heading-hero font-extrabold leading-[0.93] tracking-[-0.03em] text-[var(--color-cherry)]">
                  <span className="block">Good hair.</span>
                  <span className="font-display block font-semibold italic text-[var(--color-coral)]">
                    Good mood.
                  </span>
                  <span className="mt-1 block text-[var(--color-teal)]">
                    More{' '}
                    <span className="relative inline-block font-display italic font-semibold text-[var(--color-cherry)]">
                      you.
                      <svg
                        viewBox="0 0 240 20"
                        fill="none"
                        preserveAspectRatio="none"
                        aria-hidden="true"
                        className="pointer-events-none absolute -bottom-1.5 left-0 h-3 w-full text-[var(--color-coral)]"
                      >
                        <path
                          d="M4 13C62 4 152 3 236 11"
                          stroke="currentColor"
                          strokeWidth="4.2"
                          strokeLinecap="round"
                          strokeDasharray="240"
                          style={{
                            strokeDashoffset: 'calc(var(--tour-p, 0) * 580)',
                          }}
                        />
                      </svg>
                    </span>
                  </span>
                </h1>

                <p className="mt-4 max-w-md text-sm leading-relaxed text-[var(--color-ink-muted)] sm:mt-5 sm:text-base">
                  {activeStop.detail}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-4 sm:mt-7 sm:gap-5">
                  <MagneticButton
                    type="button"
                    onClick={() => onOpenBooking()}
                    className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-[var(--color-coral-btn)] px-6 text-xs font-bold tracking-[0.1em] uppercase text-[var(--color-cream)] hover:bg-[var(--color-cherry)] sm:px-7"
                  >
                    <span>Book Appointment</span>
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

                  <button
                    type="button"
                    onClick={() => onNavigateSection('service-menu')}
                    className="editorial-link min-h-[44px] cursor-pointer text-xs font-bold tracking-[0.12em] uppercase text-[var(--color-cherry)] hover:text-[var(--color-coral-btn)]"
                  >
                    Explore Menu
                  </button>
                </div>
              </div>
            )}

            {/* Beats 2–5 (18%–90%): Deterministic Emotional Storytelling Overlays */}
            {safeStageIndex >= 1 && safeStageIndex <= 4 && (
              <div
                style={{
                  opacity: 'var(--beat-alpha, 1)',
                  transform: 'translate3d(0, calc(var(--beat-y, 0) * 1px), 0)',
                }}
              >
                <div className="mb-4 flex items-center gap-3">
                  {safeStageIndex === 1 && (
                    <ScissorsDoodle className="size-7 text-[var(--color-coral)]" />
                  )}
                  {safeStageIndex === 2 && (
                    <BotanicalSprig className="size-8 text-[var(--color-teal)]" />
                  )}
                  {safeStageIndex === 3 && (
                    <FloralDoodle className="size-8 text-[var(--color-coral)]" />
                  )}
                  {safeStageIndex === 4 && (
                    <MirrorDoodle className="h-9 w-6 text-[var(--color-cherry)]" />
                  )}
                  <div className="h-px w-12 bg-[var(--color-border-strong)]" aria-hidden="true" />
                </div>

                <h2 className="heading-section font-extrabold leading-[1.02] tracking-[-0.025em] text-[var(--color-cherry)]">
                  <span className="block">{activeStop.headlineLead}</span>
                  <span className="font-display block font-semibold italic text-[var(--color-coral)]">
                    {activeStop.headlineAccent}
                  </span>
                </h2>

                <p className="mt-4 max-w-md text-sm leading-relaxed text-[var(--color-ink-muted)] sm:text-base">
                  {activeStop.detail}
                </p>

                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => onOpenBooking()}
                    className="editorial-link min-h-[44px] cursor-pointer text-xs font-bold tracking-[0.12em] uppercase text-[var(--color-cherry)] hover:text-[var(--color-coral-btn)]"
                  >
                    Reserve a Chair →
                  </button>
                </div>
              </div>
            )}

            {/* Beat 6 (90%–100%): Final Composition — Ready for Your Good Hair Day */}
            {safeStageIndex === 5 && (
              <div
                style={{
                  opacity: 'var(--beat-alpha, 1)',
                  transform: 'translate3d(0, calc(var(--beat-y, 0) * 1px), 0)',
                }}
              >
                <h2 className="heading-section font-extrabold leading-[1.02] tracking-[-0.025em] text-[var(--color-cherry)]">
                  <span className="block">{activeStop.headlineLead}</span>
                  <span className="relative inline-block font-display font-semibold italic text-[var(--color-coral)]">
                    {activeStop.headlineAccent}
                    <BrushUnderline className="-bottom-1.5 left-0 h-2.5 w-full text-[var(--color-butter)]" />
                  </span>
                </h2>

                <p className="mt-2.5 max-w-md text-xs leading-relaxed text-[var(--color-ink-muted)] sm:text-sm">
                  {selectedService.includes}.
                </p>

                <div className="mt-3.5 flex flex-wrap gap-2 sm:mt-4">
                  {FEATURED_BOOKING_SERVICES.map((service) => {
                    const active = service.id === selectedService.id;
                    return (
                      <button
                        key={service.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => onSelectService(service)}
                        className={cn(
                          'salon-control min-h-[38px] cursor-pointer rounded-full border px-3.5 text-xs font-bold',
                          active
                            ? 'border-[var(--color-cherry)] bg-[var(--color-cherry)] text-[var(--color-cream)]'
                            : 'border-[var(--color-border-strong)] bg-transparent text-[var(--color-cherry)] hover:border-[var(--color-coral)] hover:text-[var(--color-coral-btn)]',
                        )}
                      >
                        {service.shortLabel}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-y border-[var(--color-border)] py-3">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold uppercase tracking-[0.08em] text-[var(--color-ink-muted)]">
                      Guests
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        aria-label="Decrease guest count"
                        disabled={guestCount <= 1}
                        onClick={() => onChangeGuestCount(Math.max(1, guestCount - 1))}
                        className="salon-control flex size-9 cursor-pointer items-center justify-center rounded-full border border-[var(--color-border-strong)] text-sm font-bold text-[var(--color-cherry)] hover:border-[var(--color-coral)] disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        −
                      </button>
                      <span
                        className="min-w-[20px] text-center text-sm font-extrabold tabular-nums text-[var(--color-cherry)]"
                        aria-live="polite"
                      >
                        {guestCount}
                      </span>
                      <button
                        type="button"
                        aria-label="Increase guest count"
                        disabled={guestCount >= 4}
                        onClick={() => onChangeGuestCount(Math.min(4, guestCount + 1))}
                        className="salon-control flex size-9 cursor-pointer items-center justify-center rounded-full border border-[var(--color-border-strong)] text-sm font-bold text-[var(--color-cherry)] hover:border-[var(--color-coral)] disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="block text-[11px] font-semibold text-[var(--color-ink-subtle)]">
                      {totalMinutes} mins · {guestCount} {guestCount === 1 ? 'guest' : 'guests'}
                    </span>
                    <span className="font-display text-2xl font-bold tabular-nums text-[var(--color-cherry)] sm:text-3xl">
                      ₹{totalPrice.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>

                <MagneticButton
                  type="button"
                  onClick={() => onOpenBooking(selectedService)}
                  className="mt-4 inline-flex min-h-[46px] items-center gap-2.5 rounded-full bg-[var(--color-coral-btn)] px-6 text-xs font-bold tracking-[0.1em] uppercase text-[var(--color-cream)] hover:bg-[var(--color-cherry)] sm:mt-5"
                >
                  <span>Confirm Date &amp; Time</span>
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
              </div>
            )}
          </div>

          {/* ZONE B: Protected Safety & Blending Buffer (5vw desktop, 4vw tablet) */}
          <div aria-hidden="true" className="hidden md:order-2 md:block md:h-full" />

          {/* LAYER 1 & 2: Clipped Cinematic Viewport (Zone C — strictly preserved) */}
          <div
            data-slot="cinematic-viewport"
            className="cinematic-viewport-mask relative order-1 h-[38dvh] w-full shrink-0 overflow-clip md:order-3 md:mt-10 md:h-[85dvh] lg:mt-10 lg:h-[86dvh]"
          >
            <ScrollCanvas framesRef={framesRef} progressRef={progressRef} ready={ready} />
          </div>
        </div>
      </div>
    </section>
  );
}
