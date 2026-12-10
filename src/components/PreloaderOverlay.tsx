import { STUDIO_INFO } from '../data/salonData';
import { cn } from '../utils/cn';
import { ScissorsDoodle } from './SalonArt';

interface PreloaderOverlayProps {
  progress: number;
  ready: boolean;
  error: string | null;
  onRetry: () => void;
}

export function PreloaderOverlay({ error, onRetry }: PreloaderOverlayProps) {
  if (!error) {
    return null;
  }

  return (
    <div
      data-slot="preloader-overlay"
      role="alertdialog"
      aria-live="assertive"
      aria-label="Unable to load studio"
      className={cn(
        'fixed inset-0 z-[75] flex flex-col items-center justify-center px-6',
        'bg-[var(--color-soft-white)] text-[var(--color-deep-violet)]',
      )}
    >
      <div className="w-full max-w-xs text-center">
        <ScissorsDoodle className="mx-auto mb-3 size-8 text-[var(--color-orchid)]" />
        <h1 className="font-display text-4xl font-bold text-[var(--color-deep-violet)]">
          {STUDIO_INFO.brand}
        </h1>
        <div className="mt-6 rounded-2xl border border-[var(--color-error)]/30 bg-[var(--color-error-tint)] p-6 text-left">
          <p className="text-sm font-semibold text-[var(--color-error)]">
            Studio preview could not load
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-[var(--color-ink-muted)]">{error}</p>
          <button
            type="button"
            onClick={onRetry}
            className="salon-control mt-4 inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full bg-[var(--color-orchid)] px-6 text-sm font-semibold text-[var(--color-soft-white)] hover:bg-[var(--color-deep-plum)]"
          >
            Try Again
          </button>
        </div>
      </div>
    </div>
  );
}
