import { GALLERY_MOMENTS } from '../data/salonData';
import { cn } from '../utils/cn';
import { WordReveal } from './MotionPrimitives';
import { GlamDaySticker } from './SalonStickers';
import {
  FloralDecoration,
  OrganicImageReveal,
  WatercolorBackground,
} from './WatercolorBackground';

interface GallerySectionProps {
  onScrollToTourProgress: (progress: number) => void;
}

export function GallerySection({ onScrollToTourProgress }: GallerySectionProps) {
  return (
    <section
      id="salon-gallery"
      aria-label="Inside LM Studio gallery"
      className="relative scroll-mt-24 overflow-hidden border-t border-[var(--color-border)] bg-[var(--color-soft-white)] py-[var(--section-pad-y)] text-[var(--color-deep-violet)]"
    >
      <WatercolorBackground variant="dual" className="opacity-65" />

      <div className="relative z-10 mx-auto max-w-[var(--container-max)] px-5 sm:px-8 lg:px-14">
        <div className="flex flex-col gap-6 border-b border-[var(--color-border)] pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="mb-3 flex items-center gap-4">
              <GlamDaySticker />
              <span className="text-xs font-bold tracking-[0.16em] uppercase text-[var(--color-orchid-hover)]">
                Inside LM Studio
              </span>
            </div>

            <h2 className="heading-display font-bold leading-[0.98] tracking-[-0.03em] text-[var(--color-deep-violet)]">
              <WordReveal
                words={[
                  { text: 'Every' },
                  { text: 'corner' },
                  {
                    text: 'painted',
                    italic: true,
                    className: 'font-italic text-[var(--color-dusty-rose-aa)]',
                  },
                ]}
              />
              <span className="block text-[var(--color-deep-plum)]">in calm light.</span>
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onScrollToTourProgress(0)}
            className="editorial-link min-h-[44px] cursor-pointer self-start text-sm font-semibold text-[var(--color-orchid-hover)] hover:text-[var(--color-deep-plum)] lg:self-auto"
          >
            Replay Full Walkthrough ↑
          </button>
        </div>

        {/* Curated Asymmetrical Editorial Photography Grid */}
        <div className="relative mt-12 grid gap-8 lg:grid-cols-12 lg:items-end">
          {GALLERY_MOMENTS.map((moment, idx) => (
            <OrganicImageReveal
              key={moment.id}
              delayMs={idx * 85}
              className={moment.gridSpan}
            >
              <figure className="group">
                <div
                  className={cn(
                    'overflow-hidden bg-[var(--color-light-lilac)]',
                    moment.arched ? 'mask-arch' : 'rounded-[var(--radius-frame)]',
                    moment.aspectClass,
                  )}
                >
                  <img
                    src={moment.frameSrc}
                    alt={moment.caption}
                    loading="lazy"
                    style={{ objectPosition: moment.objectPosition }}
                    className="h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-editorial)] group-hover:scale-[1.04]"
                  />
                </div>
                <figcaption className="mt-4 flex items-baseline justify-between gap-4">
                  <div>
                    <h3 className="font-display text-2xl font-bold text-[var(--color-deep-violet)]">
                      {moment.title}
                    </h3>
                    <p className="mt-1 text-sm text-[var(--color-ink-muted)]">{moment.caption}</p>
                  </div>
                  <span className="font-italic text-xl font-semibold italic text-[var(--color-dusty-rose-aa)]">
                    0{idx + 1}
                  </span>
                </figcaption>
              </figure>
            </OrganicImageReveal>
          ))}

          <FloralDecoration className="pointer-events-none absolute -bottom-10 -right-8 hidden size-40 opacity-85 lg:block" />
        </div>
      </div>
    </section>
  );
}
