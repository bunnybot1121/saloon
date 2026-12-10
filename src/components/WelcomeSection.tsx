import { CRAFT_CALLOUTS } from '../data/salonData';
import { cn } from '../utils/cn';
import { RevealBlock, WordReveal } from './MotionPrimitives';
import {
  BotanicalSprig,
  BrushUnderline,
  FloralDoodle,
  HairWaveLineArt,
  LipstickDoodle,
  ScissorsDoodle,
  SparkleAccent,
} from './SalonArt';
import { SelfLoveSticker } from './SalonStickers';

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
      className="relative scroll-mt-16 bg-[var(--color-cream)] text-[var(--color-cherry)]"
    >
      {/* Confident Black Cherry Editorial Marquee Band */}
      <div
        className="border-y border-[var(--color-cherry)]/15 bg-[var(--color-cherry)] py-3.5 text-[var(--color-cream)]"
        aria-hidden="true"
      >
        <div className="animate-marquee flex w-max items-center gap-7 whitespace-nowrap">
          {[...MARQUEE_PHRASES, ...MARQUEE_PHRASES].map((phrase, idx) => (
            <span key={`${phrase}-${idx}`} className="inline-flex items-center gap-7">
              <span
                className={cn(
                  'text-lg tracking-[-0.015em] sm:text-2xl',
                  idx % 2 === 1
                    ? 'font-display font-semibold italic text-[var(--color-butter)]'
                    : 'font-extrabold uppercase tracking-[0.06em] text-[var(--color-cream)]',
                )}
              >
                {phrase}
              </span>
              <SparkleAccent className="size-3.5 text-[var(--color-coral)]" />
            </span>
          ))}
        </div>
      </div>

      {/* Asymmetrical Editorial Composition on Warm Vanilla Paper */}
      <div className="mx-auto max-w-[var(--container-max)] px-5 py-[var(--section-pad-y)] sm:px-8 lg:px-14">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left 7 Cols: Beauty Edit Headline + Purposeful Self-Love Sticker */}
          <div className="lg:col-span-7">
            <div className="mb-5 flex flex-wrap items-center gap-4">
              <SelfLoveSticker />
              <ScissorsDoodle className="size-6 text-[var(--color-coral)]" />
            </div>

            <h2 className="heading-display font-extrabold leading-[0.96] tracking-[-0.03em] text-[var(--color-cherry)]">
              <WordReveal words={[{ text: 'Beauty' }, { text: 'is' }]} />{' '}
              <span className="relative inline-block font-display font-semibold italic text-[var(--color-coral)]">
                personal.
                <BrushUnderline className="-bottom-1.5 left-0 h-3 w-full text-[var(--color-butter)]" />
              </span>
              <span className="mt-1 block text-[var(--color-teal)]">So are we.</span>
            </h2>

            <div className="mt-8 flex items-center gap-5">
              <FloralDoodle className="size-12 shrink-0 text-[var(--color-coral)]" />
              <p className="max-w-lg text-base leading-relaxed font-medium text-[var(--color-ink-muted)] sm:text-lg">
                No assembly-line haste, no harsh glare. Whether it is a child’s very first trim, a
                Saturday rosemary head spa, or a calm bridal morning, every chair at LM Studio
                moves at your pace.
              </p>
            </div>

            <HairWaveLineArt className="mt-8 h-9 w-44 text-[var(--color-lilac)]" />
          </div>

          {/* Right 5 Cols: Ruled Editorial Craft Pillars */}
          <div className="lg:col-span-5 lg:border-l lg:border-[var(--color-border)] lg:pl-10">
            <div className="divide-y divide-[var(--color-border)]">
              {CRAFT_CALLOUTS.map((callout, idx) => (
                <RevealBlock
                  key={callout.number}
                  delayMs={idx * 90}
                  className="py-6 first:pt-0 last:pb-0"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-display text-2xl font-bold italic text-[var(--color-coral)]">
                      {callout.number}
                    </span>
                    <span className="rounded-full bg-[var(--color-petal)] px-3 py-0.5 text-[11px] font-bold text-[var(--color-cherry)]">
                      {callout.metric}
                    </span>
                  </div>

                  <div className="mt-2.5 flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-display text-2xl font-bold text-[var(--color-cherry)] sm:text-3xl">
                        {callout.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                        {callout.description}
                      </p>
                    </div>
                    {idx === 1 && (
                      <LipstickDoodle className="h-12 w-8 shrink-0 text-[var(--color-coral)]/85" />
                    )}
                    {idx === 2 && (
                      <BotanicalSprig className="size-10 shrink-0 text-[var(--color-teal)]" />
                    )}
                  </div>
                </RevealBlock>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
