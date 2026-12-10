import { GALLERY_MOMENTS } from '../data/salonData';
import { cn } from '../utils/cn';
import { RevealBlock, WordReveal } from './MotionPrimitives';
import { ScissorsDoodle } from './SalonArt';

interface GallerySectionProps {
  onScrollToTourProgress: (progress: number) => void;
}

export function GallerySection({ onScrollToTourProgress }: GallerySectionProps) {
  return (
    <section
      id="salon-gallery"
      aria-label="Inside LM Studio gallery"
      className="relative scroll-mt-16 border-t border-[var(--color-border)] bg-[var(--color-cream-bright)] py-[var(--section-pad-y)] text-[var(--color-cherry)]"
    >
      <div className="mx-auto max-w-[var(--container-max)] px-5 sm:px-8 lg:px-14">
        <div className="flex flex-col gap-6 border-b border-[var(--color-border)] pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex items-center gap-3 text-[var(--color-coral-btn)]">
              <ScissorsDoodle className="size-6" />
              <span className="text-xs font-bold tracking-[0.16em] uppercase">
                Inside LM Studio
              </span>
            </div>
            <h2 className="heading-display mt-3 font-extrabold leading-[0.98] tracking-[-0.03em] text-[var(--color-cherry)]">
              <WordReveal
                words={[
                  { text: 'Every' },
                  { text: 'corner' },
                  { text: 'painted', italic: true, className: 'text-[var(--color-coral)]' },
                ]}
              />
              <span className="block text-[var(--color-teal)]">in calm light.</span>
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onScrollToTourProgress(0)}
            className="editorial-link min-h-[44px] cursor-pointer self-start text-xs font-bold tracking-[0.12em] uppercase text-[var(--color-cherry)] hover:text-[var(--color-coral-btn)] lg:self-auto"
          >
            Replay Full Walkthrough ↑
          </button>
        </div>

        {/* Structured Asymmetrical Editorial Gallery Grid */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-end">
          {GALLERY_MOMENTS.map((moment, idx) => (
            <RevealBlock key={moment.id} delayMs={idx * 80} className={moment.gridSpan}>
              <figure className="group">
                <div
                  className={cn(
                    'overflow-hidden bg-[var(--color-lilac-tint)]',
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
                    <h3 className="font-display text-2xl font-bold text-[var(--color-cherry)]">
                      {moment.title}
                    </h3>
                    <p className="mt-1 text-sm text-[var(--color-ink-muted)]">
                      {moment.caption}
                    </p>
                  </div>
                  <span className="font-display text-lg font-semibold italic text-[var(--color-coral)]">
                    0{idx + 1}
                  </span>
                </figcaption>
              </figure>
            </RevealBlock>
          ))}
        </div>
      </div>
    </section>
  );
}
