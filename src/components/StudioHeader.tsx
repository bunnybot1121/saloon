import { useEffect, useRef, useState } from 'react';
import { SHOWCASE_STOPS, STUDIO_INFO } from '../data/salonData';
import { cn } from '../utils/cn';
import { MagneticButton } from './MotionPrimitives';
import { BotanicalSprig, ScissorsDoodle } from './SalonArt';

export type NavSectionId = 'tour' | 'welcome' | 'services' | 'team' | 'gallery' | 'visit';

interface StudioHeaderProps {
  activeSection: NavSectionId;
  scrolled: boolean;
  progressBarRef: React.RefObject<HTMLDivElement | null>;
  onNavigateSection: (sectionId: string) => void;
  onScrollToTourProgress: (progress: number) => void;
  onOpenBooking: () => void;
}

const HEADER_LINKS: Array<{ id: NavSectionId; targetId: string; label: string; note: string }> = [
  { id: 'tour', targetId: 'studio-tour', label: 'Tour', note: '01 · Studio arrival' },
  { id: 'welcome', targetId: 'welcome-story', label: 'About', note: '02 · Beauty is personal' },
  { id: 'services', targetId: 'service-menu', label: 'Services', note: '03 · Beauty menu' },
  { id: 'team', targetId: 'stylist-team', label: 'Atelier', note: '04 · Interior & stylists' },
  { id: 'gallery', targetId: 'salon-gallery', label: 'Gallery', note: '05 · Studio spaces' },
  { id: 'visit', targetId: 'visit-studio', label: 'Visit', note: '06 · Hours & booking' },
];

export function StudioHeader({
  activeSection,
  scrolled,
  progressBarRef,
  onNavigateSection,
  onScrollToTourProgress,
  onOpenBooking,
}: StudioHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeOverlayRef = useRef<HTMLButtonElement | null>(null);

  const isDarkSection = activeSection === 'visit';

  useEffect(() => {
    if (!menuOpen) return;
    closeOverlayRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const handleLinkClick = (targetId: string) => {
    setMenuOpen(false);
    onNavigateSection(targetId);
  };

  return (
    <>
      <header
        data-slot="studio-header"
        className={cn(
          'fixed inset-x-0 top-0 z-40 transition-colors duration-300',
          !scrolled && activeSection === 'tour'
            ? 'border-b border-[var(--color-border)] bg-[var(--color-cream)]/92 text-[var(--color-cherry)] backdrop-blur-md md:border-b-0 md:bg-transparent md:backdrop-blur-none'
            : isDarkSection
              ? 'border-b border-[var(--color-border-light)] bg-[var(--color-cherry)]/94 text-[var(--color-cream)] backdrop-blur-md'
              : 'border-b border-[var(--color-border)] bg-[var(--color-cream)]/92 text-[var(--color-cherry)] backdrop-blur-md',
        )}
      >
        <div
          className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2.5px] bg-transparent"
          aria-hidden="true"
        >
          <div
            ref={progressBarRef}
            className="h-full w-0 bg-[var(--color-coral)]"
            style={{ willChange: 'width' }}
          />
        </div>

        <div className="mx-auto flex h-[var(--header-height)] max-w-[var(--container-max)] items-center justify-between gap-4 px-5 sm:px-8 lg:px-14">
          <button
            type="button"
            onClick={() => handleLinkClick('studio-tour')}
            aria-label="LM Studio Family Salon — return to top"
            className="group flex min-h-[44px] shrink-0 cursor-pointer items-center gap-2.5 text-left"
          >
            <ScissorsDoodle
              className={cn(
                'size-5 transition-transform duration-300 group-hover:rotate-12',
                isDarkSection ? 'text-[var(--color-butter)]' : 'text-[var(--color-coral)]',
              )}
            />
            <span className="whitespace-nowrap">
              <span className="font-display text-xl font-bold leading-none tracking-[-0.02em] sm:text-2xl">
                {STUDIO_INFO.brand}
              </span>
              <span
                className={cn(
                  'ml-2 hidden text-[10px] font-bold tracking-[0.18em] uppercase sm:inline',
                  isDarkSection ? 'text-[var(--color-petal)]' : 'text-[var(--color-teal)]',
                )}
              >
                {STUDIO_INFO.subtitle}
              </span>
            </span>
          </button>

          <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
            {HEADER_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLinkClick(item.targetId)}
                  aria-current={isActive ? 'location' : undefined}
                  className={cn(
                    'editorial-link min-h-[44px] cursor-pointer whitespace-nowrap text-xs font-bold tracking-[0.1em] uppercase transition-colors',
                    isActive
                      ? isDarkSection
                        ? 'text-[var(--color-butter)]'
                        : 'text-[var(--color-coral-btn)]'
                      : isDarkSection
                        ? 'text-[var(--color-on-dark-muted)] hover:text-[var(--color-cream)]'
                        : 'text-[var(--color-ink-muted)] hover:text-[var(--color-cherry)]',
                  )}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className={cn(
                        'size-1.5 rounded-full',
                        isDarkSection
                          ? 'bg-[var(--color-butter)]'
                          : 'bg-[var(--color-coral)]',
                      )}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-3">
            <MagneticButton
              type="button"
              onClick={onOpenBooking}
              className="inline-flex min-h-[44px] items-center rounded-full bg-[var(--color-coral-btn)] px-5 text-xs font-bold tracking-[0.09em] uppercase text-[var(--color-cream)] hover:bg-[var(--color-coral-deep)]"
            >
              Book Chair
            </MagneticButton>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-label="Open navigation menu"
              className={cn(
                'flex min-h-[44px] cursor-pointer items-center gap-2 px-1 text-xs font-bold tracking-[0.12em] uppercase lg:hidden',
                isDarkSection ? 'text-[var(--color-cream)]' : 'text-[var(--color-cherry)]',
              )}
            >
              <span>Menu</span>
              <span className="flex flex-col gap-1.5" aria-hidden="true">
                <span className="block h-[1.5px] w-5 bg-current" />
                <span className="block h-[1.5px] w-3.5 bg-current" />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Black Cherry Mobile & Quick-Jump Editorial Overlay */}
      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Studio navigation menu"
          className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-[var(--color-cherry)] px-6 py-6 text-[var(--color-cream)] sm:px-10"
        >
          <BotanicalSprig className="pointer-events-none fixed right-6 bottom-6 size-44 text-[var(--color-petal)]/15" />

          <div className="relative z-10 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <ScissorsDoodle className="size-5 text-[var(--color-butter)]" />
              <span className="font-display text-2xl font-bold">{STUDIO_INFO.brand}</span>
            </div>

            <button
              ref={closeOverlayRef}
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
              className="salon-control flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-[var(--color-border-light)] px-4 text-xs font-bold tracking-[0.12em] uppercase text-[var(--color-cream)] hover:bg-[var(--color-butter)] hover:text-[var(--color-cherry)]"
            >
              <span>Close</span>
              <svg
                viewBox="0 0 24 24"
                className="size-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          </div>

          <nav aria-label="Full navigation" className="relative z-10 my-auto py-8">
            <ul className="space-y-2">
              {HEADER_LINKS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleLinkClick(item.targetId)}
                    className="group flex w-full cursor-pointer items-baseline justify-between gap-4 border-b border-[var(--color-border-light)] py-3 text-left"
                  >
                    <span className="font-display text-3xl font-semibold tracking-[-0.02em] text-[var(--color-cream)] transition-colors group-hover:italic group-hover:text-[var(--color-butter)] sm:text-5xl">
                      {item.label}
                    </span>
                    <span className="text-xs font-medium text-[var(--color-on-dark-muted)]">
                      {item.note}
                    </span>
                  </button>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-2">
              {SHOWCASE_STOPS.map((stop) => (
                <button
                  key={stop.id}
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onScrollToTourProgress(stop.progress);
                  }}
                  className="salon-control min-h-[40px] cursor-pointer rounded-full border border-[var(--color-border-light)] px-3.5 text-xs font-semibold text-[var(--color-cream)] hover:border-[var(--color-butter)] hover:text-[var(--color-butter)]"
                >
                  {stop.label}
                </button>
              ))}
            </div>
          </nav>

          <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--color-border-light)] pt-5">
            <div>
              <p className="text-xs font-bold text-[var(--color-butter)]">{STUDIO_INFO.hours}</p>
              <p className="mt-0.5 text-xs text-[var(--color-on-dark-muted)]">
                {STUDIO_INFO.phone}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenBooking();
              }}
              className="salon-control min-h-[44px] cursor-pointer rounded-full bg-[var(--color-coral-btn)] px-6 text-xs font-bold tracking-[0.1em] uppercase text-[var(--color-cream)] hover:bg-[var(--color-butter)] hover:text-[var(--color-cherry)]"
            >
              Reserve a Chair
            </button>
          </div>
        </div>
      )}
    </>
  );
}
