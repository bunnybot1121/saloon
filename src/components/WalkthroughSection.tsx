import {
  FEATURED_BOOKING_SERVICES,
  SHOWCASE_STOPS,
  type SalonService,
} from '../data/salonData';
import { cn } from '../utils/cn';
import { MagneticButton } from './MotionPrimitives';
import { BrushUnderline, SparkleAccent } from './SalonArt';
import { GoodHairDaySticker, YourBeautyEditSticker } from './SalonStickers';
import { ScrollCanvas } from './ScrollCanvas';
import {
  BeautyIllustration,
  FloralDecoration,
  WatercolorBackground,
} from './WatercolorBackground';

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
      className="relative h-[440vh] w-full bg-[var(--color-soft-white)] lg:h-[520vh]"
    >
      {/* Layer 0–6: Pinned Full-Viewport Three-Zone Editorial Hero */}
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[var(--color-soft-white)] watercolor-paper-grain">
        {/* Layer 1: Stationary Dreamy Lavender & Baby Pink Watercolor Clouds softly fading before Zone C */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[var(--z-clouds)] overflow-hidden select-none"
          style={{
            WebkitMaskImage:
              'radial-gradient(ellipse 72% 88% at 24% 52%, #000 38%, transparent 88%)',
            maskImage:
              'radial-gradient(ellipse 72% 88% at 24% 52%, #000 38%, transparent 88%)',
          }}
        >
          <WatercolorBackground variant="dual" className="opacity-70" />
        </div>

        {/* Subtle Hero Corner Botanical Lily Illustration (strictly clear of text & controls) */}
        <FloralDecoration
          loading="eager"
          className="pointer-events-none absolute -bottom-8 -left-10 z-[var(--z-clouds)] hidden size-56 rotate-12 opacity-80 sm:block lg:size-64"
        />

        {/* Subtle Left Edge Scroll Progress Hairline (Desktop) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-4 top-1/2 z-[var(--z-stickers)] hidden h-36 w-[2px] -translate-y-1/2 bg-[var(--color-border)] lg:block"
        >
          <div
            ref={tourProgressBarRef}
            className="w-full bg-[var(--color-orchid)]"
            style={{ height: '0%', willChange: 'height' }}
          />
        </div>

        {/* Strict 3-Zone Responsive Layout (Protected Boundaries):
            Mobile (<768): Stacked Vertical Regions (Artwork top 36dvh, Text below)
            Tablet (768-1023): 44vw Text | 4vw Safety | 52vw Cinematic Viewport
            Desktop (1024+): 40vw Text | 5vw Safety | 55vw Cinematic Viewport */}
        <div className="relative z-[var(--z-editorial)] flex h-full w-full flex-col pt-[var(--header-height)] md:grid md:grid-cols-[44vw_4vw_52vw] md:items-center md:pt-0 lg:grid-cols-[40vw_5vw_55vw]">
          {/* LAYER 4 & 5: Stationary Editorial Typography & Purposeful Stickers (Zone A) */}
          <div className="relative z-[var(--z-editorial)] order-2 flex flex-1 flex-col justify-center px-5 pb-6 pt-2 sm:px-8 md:order-1 md:h-full md:py-20 md:pl-8 md:pr-0 lg:pl-14 lg:pr-0">
            {/* Beat 1 (0%–18%): Approved Hero Beauty Edit Composition */}
            {safeStageIndex === 0 && (
              <div
                style={{
                  opacity: 'var(--beat-alpha, 1)',
                  transform: 'translate3d(0, calc(var(--beat-y, 0) * 1px), 0)',
                }}
              >
                <div className="mb-3 flex items-center gap-3 lg:hidden">
                  <YourBeautyEditSticker className="w-24 shrink-0" />
                </div>

                <h1 className="heading-hero font-bold leading-[0.94] tracking-[-0.03em] text-[var(--color-deep-violet)]">
                  <span className="inline-flex items-start gap-2 sm:whitespace-nowrap">
                    <span>Good hair.</span>
                    <SparkleAccent className="mt-2 hidden size-4 text-[var(--color-dusty-rose)] sm:inline-block" />
                  </span>
                  <span className="font-italic block font-semibold italic text-[var(--color-dusty-rose-aa)] sm:whitespace-nowrap sm:text-[var(--color-dusty-rose)]">
                    Good mood.
                  </span>
                  <span className="mt-0.5 block text-[var(--color-deep-violet)]">
                    More{' '}
                    <span className="relative inline-block font-italic font-semibold italic text-[var(--color-deep-plum)]">
                      you.
                      <svg
                        viewBox="0 0 240 20"
                        fill="none"
                        preserveAspectRatio="none"
                        aria-hidden="true"
                        className="pointer-events-none absolute -bottom-1.5 left-0 h-3 w-full text-[var(--color-dusty-rose)]"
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

                <p className="mt-4 max-w-md text-base leading-relaxed text-[var(--color-ink-muted)] sm:mt-5 sm:text-lg">
                  {activeStop.detail}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-4 sm:mt-7 sm:gap-6">
                  <MagneticButton
                    type="button"
                    onClick={() => onOpenBooking()}
                    className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-[var(--color-orchid)] px-7 text-sm font-semibold text-[var(--color-soft-white)] shadow-[var(--shadow-soft)] hover:bg-[var(--color-deep-plum)]"
                  >
                    <span>Book Your Chair</span>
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
                    className="editorial-link min-h-[44px] cursor-pointer text-sm font-semibold text-[var(--color-deep-violet)] hover:text-[var(--color-orchid-hover)]"
                  >
                    Explore Services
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
                <div className="mb-4 flex items-center gap-4">
                  {safeStageIndex === 1 && (
                    <BeautyIllustration tool="scissors" className="h-16 w-14 object-contain" />
                  )}
                  {safeStageIndex === 2 && (
                    <img
                      src="/assets/beauty-editorial/stickers/a-little-self-love.webp"
                      alt=""
                      aria-hidden="true"
                      className="pointer-events-none h-auto w-44 select-none object-contain drop-shadow-[0_10px_18px_rgba(89,37,79,0.14)] sm:w-48"
                      style={{
                        transform: 'rotate(calc(-6deg + var(--tour-p, 0) * 12deg))',
                      }}
                    />
                  )}
                  {safeStageIndex === 3 && (
                    <img
                      src="/assets/beauty-editorial/stickers/salon-experience.webp"
                      alt=""
                      aria-hidden="true"
                      className="pointer-events-none h-auto w-44 select-none object-contain drop-shadow-[0_10px_18px_rgba(89,37,79,0.14)] sm:w-48"
                      style={{
                        transform: 'rotate(calc(3deg - var(--tour-p, 0) * 8deg))',
                      }}
                    />
                  )}
                  {safeStageIndex === 4 && (
                    <img
                      src="/assets/beauty-editorial/stickers/confidence-looks-good.webp"
                      alt=""
                      aria-hidden="true"
                      className="pointer-events-none h-auto w-44 select-none object-contain drop-shadow-[0_10px_18px_rgba(89,37,79,0.14)] sm:w-48"
                      style={{
                        transform: 'rotate(calc(-4deg + var(--tour-p, 0) * 10deg))',
                      }}
                    />
                  )}
                </div>

                <h2 className="heading-section font-bold leading-[1.0] tracking-[-0.025em] text-[var(--color-deep-violet)]">
                  <span className="block">{activeStop.headlineLead}</span>
                  <span className="font-italic block font-semibold italic text-[var(--color-dusty-rose-aa)]">
                    {activeStop.headlineAccent}
                  </span>
                </h2>

                <p className="mt-4 max-w-md text-base leading-relaxed text-[var(--color-ink-muted)] sm:text-lg">
                  {activeStop.detail}
                </p>

                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => onOpenBooking()}
                    className="editorial-link min-h-[44px] cursor-pointer text-sm font-semibold text-[var(--color-deep-plum)] hover:text-[var(--color-orchid-hover)]"
                  >
                    Reserve Your Chair →
                  </button>
                </div>
              </div>
            )}

            {/* Beat 6 (90%–100%): Final Composition — Ready for Your Next Good Hair Day */}
            {safeStageIndex === 5 && (
              <div
                style={{
                  opacity: 'var(--beat-alpha, 1)',
                  transform: 'translate3d(0, calc(var(--beat-y, 0) * 1px), 0)',
                }}
              >
                <GoodHairDaySticker className="mb-3 hidden w-24 sm:inline-block" />
                <h2 className="heading-section font-bold leading-[1.0] tracking-[-0.025em] text-[var(--color-deep-violet)]">
                  <span className="block">{activeStop.headlineLead}</span>
                  <span className="font-italic relative inline-block font-semibold italic text-[var(--color-dusty-rose-aa)]">
                    {activeStop.headlineAccent}
                    <BrushUnderline className="-bottom-1.5 left-0 h-2.5 w-full text-[var(--color-lavender)]" />
                  </span>
                </h2>

                <p className="mt-3 max-w-md text-sm leading-relaxed text-[var(--color-ink-muted)]">
                  {selectedService.includes}.
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {FEATURED_BOOKING_SERVICES.map((service) => {
                    const active = service.id === selectedService.id;
                    return (
                      <button
                        key={service.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => onSelectService(service)}
                        className={cn(
                          'salon-control min-h-[40px] cursor-pointer rounded-full border px-3.5 text-xs font-semibold',
                          active
                            ? 'border-[var(--color-deep-plum)] bg-[var(--color-deep-plum)] text-[var(--color-soft-white)]'
                            : 'border-[var(--color-border-strong)] bg-[var(--color-soft-white)]/80 text-[var(--color-deep-violet)] hover:border-[var(--color-orchid)] hover:text-[var(--color-orchid-hover)]',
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
                        className="salon-control flex size-9 cursor-pointer items-center justify-center rounded-full border border-[var(--color-border-strong)] text-sm font-bold text-[var(--color-deep-violet)] hover:border-[var(--color-orchid)] disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        −
                      </button>
                      <span
                        className="min-w-[20px] text-center text-sm font-bold tabular-nums text-[var(--color-deep-violet)]"
                        aria-live="polite"
                      >
                        {guestCount}
                      </span>
                      <button
                        type="button"
                        aria-label="Increase guest count"
                        disabled={guestCount >= 4}
                        onClick={() => onChangeGuestCount(Math.min(4, guestCount + 1))}
                        className="salon-control flex size-9 cursor-pointer items-center justify-center rounded-full border border-[var(--color-border-strong)] text-sm font-bold text-[var(--color-deep-violet)] hover:border-[var(--color-orchid)] disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="block text-xs font-medium text-[var(--color-ink-subtle)]">
                      {totalMinutes} mins · {guestCount} {guestCount === 1 ? 'guest' : 'guests'}
                    </span>
                    <span className="font-display text-2xl font-bold tabular-nums text-[var(--color-deep-violet)] sm:text-3xl">
                      ₹{totalPrice.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>

                <MagneticButton
                  type="button"
                  onClick={() => onOpenBooking(selectedService)}
                  className="mt-4 inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-[var(--color-orchid)] px-7 text-sm font-semibold text-[var(--color-soft-white)] shadow-[var(--shadow-soft)] hover:bg-[var(--color-deep-plum)] sm:mt-5"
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

          {/* ZONE B: Protected Safety & Blending Buffer + Purposeful Hero Sticker */}
          <div className="relative hidden md:order-2 md:flex md:h-full md:items-start md:justify-center">
            {safeStageIndex === 0 && (
              <YourBeautyEditSticker
                className="mt-[22vh] hidden shrink-0 lg:block z-[var(--z-stickers)]"
                style={{
                  transform: 'rotate(calc(-4deg + var(--tour-p, 0) * 18deg))',
                }}
              />
            )}
          </div>

          {/* LAYER 2 & 3: Clipped Cinematic Viewport (Zone C — strictly preserved) */}
          <div
            data-slot="cinematic-viewport"
            className="cinematic-viewport-mask relative order-1 z-[var(--z-cinematic)] h-[36dvh] w-full shrink-0 overflow-clip md:order-3 md:mt-10 md:h-[85dvh] lg:mt-10 lg:h-[86dvh]"
          >
            <ScrollCanvas framesRef={framesRef} progressRef={progressRef} ready={ready} />
          </div>
        </div>
      </div>
    </section>
  );
}
