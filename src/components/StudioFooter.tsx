import { SHOWCASE_STOPS, STUDIO_INFO } from '../data/salonData';
import { BotanicalSprig, ScissorsDoodle } from './SalonArt';

interface StudioFooterProps {
  onScrollToTourProgress: (progress: number) => void;
  onNavigateSection: (sectionId: string) => void;
  onOpenBooking: () => void;
}

export function StudioFooter({
  onScrollToTourProgress,
  onNavigateSection,
  onOpenBooking,
}: StudioFooterProps) {
  return (
    <footer
      data-slot="studio-footer"
      className="relative overflow-hidden bg-[var(--color-teal)] px-5 pt-16 pb-10 text-[var(--color-cream)] sm:px-8 sm:pt-20 lg:px-14"
    >
      <div className="mx-auto max-w-[var(--container-max)]">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="text-xs font-bold tracking-[0.18em] uppercase text-[var(--color-butter)]">
              {STUDIO_INFO.devanagari} · {STUDIO_INFO.subtitle}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[var(--color-on-dark-muted)]">
              {STUDIO_INFO.address}
            </p>
            <p className="mt-4 text-sm font-bold text-[var(--color-cream)]">
              {STUDIO_INFO.hours}
            </p>
            <p className="mt-1 text-xs text-[var(--color-on-dark-muted)]">
              {STUDIO_INFO.closedNote}
            </p>
          </div>

          <div className="md:col-span-4">
            <h2 className="text-xs font-bold tracking-[0.18em] uppercase text-[var(--color-petal)]">
              Explore the Studio
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1">
              {SHOWCASE_STOPS.map((stop) => (
                <li key={stop.id}>
                  <button
                    type="button"
                    onClick={() => onScrollToTourProgress(stop.progress)}
                    className="editorial-link min-h-[44px] cursor-pointer text-left text-xs font-semibold text-[var(--color-cream)] hover:text-[var(--color-butter)] sm:text-sm"
                  >
                    {stop.label}
                  </button>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('service-menu')}
                  className="editorial-link min-h-[44px] cursor-pointer text-left text-xs font-semibold text-[var(--color-cream)] hover:text-[var(--color-butter)] sm:text-sm"
                >
                  Service Menu
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('salon-gallery')}
                  className="editorial-link min-h-[44px] cursor-pointer text-left text-xs font-semibold text-[var(--color-cream)] hover:text-[var(--color-butter)] sm:text-sm"
                >
                  Gallery
                </button>
              </li>
            </ul>
          </div>

          <div className="flex flex-col justify-between gap-6 md:col-span-3">
            <div>
              <h2 className="text-xs font-bold tracking-[0.18em] uppercase text-[var(--color-petal)]">
                Reception Desk
              </h2>
              <a
                href={`tel:${STUDIO_INFO.phone.replace(/\s+/g, '')}`}
                className="editorial-link mt-3 min-h-[44px] text-base font-bold text-[var(--color-cream)] hover:text-[var(--color-butter)]"
              >
                {STUDIO_INFO.phone}
              </a>
              <div>
                <a
                  href={`mailto:${STUDIO_INFO.email}`}
                  className="editorial-link min-h-[44px] text-xs text-[var(--color-on-dark-muted)] hover:text-[var(--color-cream)]"
                >
                  {STUDIO_INFO.email}
                </a>
              </div>
              <div>
                <a
                  href={STUDIO_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link min-h-[44px] text-xs text-[var(--color-on-dark-muted)] hover:text-[var(--color-butter)]"
                >
                  Google Maps Directions
                </a>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onOpenBooking}
                className="salon-control min-h-[44px] cursor-pointer rounded-full bg-[var(--color-coral-btn)] px-5 text-xs font-bold tracking-[0.1em] uppercase text-[var(--color-cream)] hover:bg-[var(--color-butter)] hover:text-[var(--color-cherry)]"
              >
                Book Now
              </button>
              <button
                type="button"
                onClick={() => onScrollToTourProgress(0)}
                className="salon-control min-h-[44px] cursor-pointer rounded-full border border-[var(--color-border-light)] px-4 text-xs font-bold tracking-[0.1em] uppercase text-[var(--color-cream)] hover:border-[var(--color-butter)] hover:text-[var(--color-butter)]"
              >
                Top ↑
              </button>
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-[var(--color-border-light)] pt-8">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
            <div className="flex items-center gap-4">
              <ScissorsDoodle className="size-10 shrink-0 text-[var(--color-butter)] sm:size-12" />
              <span className="font-display heading-footer-mark font-bold italic leading-[0.88] tracking-[-0.03em] text-[var(--color-cream)]">
                LM STUDIO
              </span>
              <BotanicalSprig className="hidden size-12 text-[var(--color-petal)]/80 sm:block" />
            </div>

            <div className="text-xs text-[var(--color-on-dark-muted)] lg:text-right">
              <p>© {new Date().getFullYear()} {STUDIO_INFO.brand} Family Salon.</p>
              <p className="mt-1">Walk-ins welcome · Appointments recommended</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
