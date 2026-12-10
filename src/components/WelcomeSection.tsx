import { CRAFT_CALLOUTS } from '../data/salonData';
import { cn } from '../utils/cn';
import { RevealBlock, WordReveal } from './MotionPrimitives';
import { BrushUnderline, SparkleAccent } from './SalonArt';
import {
  BeautyIllustration,
  FloralDecoration,
  WatercolorBackground,
} from './WatercolorBackground';

const MARQUEE_PHRASES = [
  'TAILORED CUTS',
  'Bridal Artistry',
  'BOTANICAL HEAD SPA',
  'Family Atelier',
  'DIMENSIONAL COLOUR',
  'Unhurried Craft',
];

export function WelcomeSection() {
  return (
    <section
      id="welcome-story"
      aria-label="Studio philosophy and craft pillars"
      className="relative scroll-mt-24 overflow-hidden bg-[var(--color-soft-white)] text-[var(--color-deep-violet)]"
    >
      {/* Editorial Deep Violet Marquee Band */}
      <div
        className="border-y border-[var(--color-deep-violet)]/15 bg-[var(--color-deep-violet)] py-3.5 text-[var(--color-soft-white)]"
        aria-hidden="true"
      >
        <div className="animate-marquee flex w-max items-center gap-7 whitespace-nowrap">
          {[...MARQUEE_PHRASES, ...MARQUEE_PHRASES].map((phrase, idx) => (
            <span key={`${phrase}-${idx}`} className="inline-flex items-center gap-7">
              <span
                className={cn(
                  'text-lg tracking-[-0.015em] sm:text-2xl',
                  idx % 2 === 1
                    ? 'font-italic font-semibold italic text-[var(--color-baby-pink)]'
                    : 'font-extrabold uppercase tracking-[0.06em] text-[var(--color-soft-white)]',
                )}
              >
                {phrase}
              </span>
              <SparkleAccent className="size-3.5 text-[var(--color-lavender)]" />
            </span>
          ))}
        </div>
      </div>

      {/* Dreamy Baby Pink & Lavender Cloud Wash */}
      <div className="relative">
        <WatercolorBackground variant="pink" className="opacity-70" />

        <div className="relative z-10 mx-auto max-w-[var(--container-max)] px-5 py-[var(--section-pad-y)] sm:px-8 lg:px-14">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            {/* Left 7 Cols: Beauty Magazine Editorial Typography + Craft Pillars */}
            <div className="lg:col-span-7">
              <div className="mb-4 flex items-center gap-2.5 text-[var(--color-orchid-hover)]">
                <SparkleAccent className="size-4" />
                <span className="text-xs font-bold tracking-[0.16em] uppercase">
                  Studio Philosophy
                </span>
              </div>

              <h2 className="heading-display font-bold leading-[0.98] tracking-[-0.03em] text-[var(--color-deep-violet)]">
                <WordReveal words={[{ text: 'Beauty' }, { text: 'is' }]} />{' '}
                <span className="font-italic relative inline-block font-semibold italic text-[var(--color-dusty-rose-aa)]">
                  personal.
                  <BrushUnderline className="-bottom-1.5 left-0 h-3 w-full text-[var(--color-lavender)]" />
                </span>
                <span className="mt-1 block text-[var(--color-deep-plum)]">So are we.</span>
              </h2>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--color-ink-muted)] sm:text-lg">
                No assembly-line haste, no harsh glare. Whether it is a child’s very first trim, a
                Saturday rosemary head spa, or a calm bridal morning, every chair at LM Studio
                moves at your pace.
              </p>

              {/* Ruled Editorial Craft Pillars */}
              <div className="mt-10 divide-y divide-[var(--color-border)] border-t border-[var(--color-border)]">
                {CRAFT_CALLOUTS.map((callout, idx) => (
                  <RevealBlock key={callout.number} delayMs={idx * 85} className="py-6">
                    <div className="flex items-start justify-between gap-5">
                      <div>
                        <div className="flex flex-wrap items-center gap-3">
                          <span className="font-italic text-2xl font-semibold italic text-[var(--color-dusty-rose-aa)]">
                            {callout.number}
                          </span>
                          <span className="rounded-full bg-[var(--color-light-lilac)] px-3 py-0.5 text-[11px] font-bold text-[var(--color-deep-plum)]">
                            {callout.metric}
                          </span>
                        </div>
                        <h3 className="font-display mt-2 text-2xl font-bold text-[var(--color-deep-violet)] sm:text-3xl">
                          {callout.title}
                        </h3>
                        <p className="mt-1.5 max-w-lg text-sm leading-relaxed text-[var(--color-ink-muted)] sm:text-base">
                          {callout.description}
                        </p>
                      </div>

                      {idx === 0 && (
                        <BeautyIllustration
                          tool="scissors"
                          className="hidden h-16 w-12 shrink-0 sm:block"
                        />
                      )}
                      {idx === 1 && (
                        <BeautyIllustration
                          tool="perfume-lavender"
                          className="hidden h-16 w-16 shrink-0 sm:block"
                        />
                      )}
                      {idx === 2 && (
                        <BeautyIllustration
                          tool="chair"
                          className="hidden h-16 w-14 shrink-0 sm:block"
                        />
                      )}
                    </div>
                  </RevealBlock>
                ))}
              </div>
            </div>

            {/* Right 5 Cols: Seamless Editorial Female Portrait + Floral Corner Accent */}
            <div className="relative flex flex-col items-center lg:col-span-5">
              <div className="relative w-full max-w-md">
                <RevealBlock className="relative z-10">
                  <img
                    src="/assets/beauty-editorial/portraits/portrait-sophisticated-updo.webp"
                    alt="Watercolor illustration of a woman with a floral low-chignon updo hairstyle"
                    loading="lazy"
                    decoding="async"
                    className="mx-auto h-auto w-full max-w-[400px] object-contain"
                  />
                </RevealBlock>
                <FloralDecoration className="absolute -bottom-6 -right-4 z-20 size-36 opacity-90 sm:size-44" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
