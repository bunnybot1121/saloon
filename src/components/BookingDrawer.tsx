import { useEffect, useRef, useState } from 'react';
import {
  SALON_SERVICES,
  STUDIO_INFO,
  STYLIST_TEAM,
  type SalonService,
} from '../data/salonData';
import { cn } from '../utils/cn';
import { ScissorsDoodle } from './SalonArt';

interface BookingDrawerProps {
  open: boolean;
  selectedService: SalonService;
  guestCount: number;
  onSelectService: (service: SalonService) => void;
  onChangeGuestCount: (count: number) => void;
  onClose: () => void;
}

const TIME_SLOTS = ['10:30 AM', '12:00 PM', '2:30 PM', '4:30 PM', '6:30 PM'];

type SubmissionState = 'idle' | 'submitting' | 'confirmed';

function getNextOpenLocalDateIso(): string {
  const now = new Date();
  if (now.getDay() === 1) {
    now.setDate(now.getDate() + 1);
  }
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function BookingDrawer({
  open,
  selectedService,
  guestCount,
  onSelectService,
  onChangeGuestCount,
  onClose,
}: BookingDrawerProps) {
  const todayIso = getNextOpenLocalDateIso();
  const [guestName, setGuestName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState(todayIso);
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[1]);
  const [preferredStylist, setPreferredStylist] = useState('Any Available Specialist');
  const [notes, setNotes] = useState('');
  const [fieldError, setFieldError] = useState<string | null>(null);
  const [status, setStatus] = useState<SubmissionState>('idle');
  const [bookingCode, setBookingCode] = useState('');

  const panelRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) {
      return;
    }

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }

      if (event.key === 'Tab' && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      previousFocusRef.current?.focus?.();
    };
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  const totalPrice = selectedService.priceInr * guestCount;
  const isMondaySelected = Boolean(date) && new Date(`${date}T12:00:00`).getDay() === 1;

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setFieldError(null);

    const trimmedName = guestName.trim();
    const digits = phone.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      setFieldError('Please enter your full name so our reception team can greet you.');
      return;
    }
    if (digits.length < 10) {
      setFieldError('Please enter a valid 10-digit mobile number for booking confirmation.');
      return;
    }
    if (!date) {
      setFieldError('Please choose a preferred appointment date.');
      return;
    }
    if (isMondaySelected) {
      setFieldError(
        'LM Studio is closed on Mondays for studio care — please choose Tuesday through Sunday.',
      );
      return;
    }

    setStatus('submitting');
    window.setTimeout(() => {
      const code = `LM-${Math.floor(1000 + Math.random() * 9000)}`;
      setBookingCode(code);
      setStatus('confirmed');
    }, 550);
  };

  const resetForm = () => {
    setStatus('idle');
    setFieldError(null);
    setGuestName('');
    setPhone('');
    setNotes('');
  };

  const whatsappSummaryUrl = `https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Hello LM Studio! Booking Ref ${bookingCode}: ${selectedService.name} for ${guestCount} guest(s) on ${date} at ${timeSlot} (${preferredStylist}). Name: ${guestName.trim()}`,
  )}`;

  return (
    <div
      data-slot="booking-drawer"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-drawer-title"
      className="fixed inset-0 z-[var(--z-drawer)] flex justify-end"
    >
      <div
        className="fixed inset-0 bg-[var(--color-deep-violet)]/45 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        ref={panelRef}
        className="relative z-10 flex h-full w-full max-w-md flex-col overflow-y-auto border-l border-[var(--color-border)] bg-[var(--color-soft-white)] p-6 shadow-[var(--shadow-drawer)] sm:p-8"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[var(--color-border)] pb-4">
          <div>
            <p className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.16em] uppercase text-[var(--color-orchid-hover)]">
              <ScissorsDoodle className="size-4 text-[var(--color-deep-violet)]" />
              <span>
                {STUDIO_INFO.brand} · {STUDIO_INFO.subtitle}
              </span>
            </p>
            <h2
              id="booking-drawer-title"
              className="font-display mt-1 text-4xl font-bold leading-none text-[var(--color-deep-violet)]"
            >
              Reserve Your Chair
            </h2>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close reservation panel"
            className="salon-control flex size-11 cursor-pointer items-center justify-center rounded-full border border-[var(--color-border-strong)] bg-[var(--color-soft-white)] text-[var(--color-deep-violet)] hover:border-[var(--color-orchid)] hover:bg-[var(--color-baby-pink)]"
          >
            <svg
              viewBox="0 0 24 24"
              className="size-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        </div>

        {status === 'confirmed' ? (
          <div className="mt-8 flex flex-1 flex-col justify-between">
            <div className="rounded-2xl border border-[var(--color-orchid)]/30 bg-[var(--color-light-lilac)] p-6">
              <p className="text-xs font-bold tracking-[0.16em] uppercase text-[var(--color-orchid-hover)]">
                Reservation Requested
              </p>
              <h3 className="font-display mt-2 text-3xl font-bold text-[var(--color-deep-violet)]">
                We’ll see you, {guestName.trim()}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                Reference{' '}
                <strong className="tabular-nums text-[var(--color-deep-violet)]">
                  {bookingCode}
                </strong>{' '}
                is noted for <strong>{selectedService.name}</strong> ({guestCount}{' '}
                {guestCount === 1 ? 'guest' : 'guests'}) on <strong>{date}</strong> at{' '}
                <strong>{timeSlot}</strong> with <strong>{preferredStylist}</strong>.
              </p>
              <p className="mt-4 border-t border-[var(--color-border)] pt-3 text-xs text-[var(--color-ink-muted)]">
                Need an instant change? Call {STUDIO_INFO.phone} or share this request directly on
                WhatsApp below.
              </p>
            </div>

            <div className="mt-6 space-y-3">
              <a
                href={whatsappSummaryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="salon-control flex min-h-[48px] w-full items-center justify-center rounded-full bg-[var(--color-orchid)] px-4 text-xs font-bold tracking-[0.1em] uppercase text-[var(--color-soft-white)] hover:bg-[var(--color-deep-plum)]"
              >
                Send Confirmation via WhatsApp
              </a>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={resetForm}
                  className="salon-control min-h-[44px] flex-1 cursor-pointer rounded-full border border-[var(--color-border-strong)] bg-[var(--color-soft-white)] px-4 text-xs font-bold uppercase text-[var(--color-deep-violet)] hover:border-[var(--color-orchid)]"
                >
                  Book Another
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="salon-control min-h-[44px] flex-1 cursor-pointer rounded-full border border-[var(--color-border)] bg-transparent px-4 text-xs font-bold uppercase text-[var(--color-deep-violet)] hover:border-[var(--color-deep-violet)]"
                >
                  Done
                </button>
              </div>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 flex flex-1 flex-col gap-4" noValidate>
            {fieldError && (
              <div
                role="alert"
                className="rounded-xl border border-[var(--color-error)]/30 bg-[var(--color-error-tint)] px-4 py-3 text-xs font-semibold text-[var(--color-error)]"
              >
                {fieldError}
              </div>
            )}

            <div>
              <label
                htmlFor="booking-service"
                className="block text-xs font-bold tracking-[0.08em] uppercase text-[var(--color-ink-muted)]"
              >
                Treatment
              </label>
              <select
                id="booking-service"
                value={selectedService.id}
                onChange={(e) => {
                  const found = SALON_SERVICES.find((s) => s.id === e.target.value);
                  if (found) onSelectService(found);
                }}
                className="salon-control mt-1.5 min-h-[44px] w-full rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-soft-white)] px-3 text-sm font-medium text-[var(--color-deep-violet)]"
              >
                {SALON_SERVICES.map((service) => (
                  <option key={service.id} value={service.id}>
                    {service.name} — ₹{service.priceInr.toLocaleString('en-IN')}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="booking-date"
                  className="block text-xs font-bold tracking-[0.08em] uppercase text-[var(--color-ink-muted)]"
                >
                  Date (Tue–Sun)
                </label>
                <input
                  id="booking-date"
                  type="date"
                  min={todayIso}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="salon-control mt-1.5 min-h-[44px] w-full rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-soft-white)] px-3 text-sm text-[var(--color-deep-violet)]"
                />
              </div>

              <div>
                <label
                  htmlFor="booking-guests"
                  className="block text-xs font-bold tracking-[0.08em] uppercase text-[var(--color-ink-muted)]"
                >
                  Guests
                </label>
                <select
                  id="booking-guests"
                  value={guestCount}
                  onChange={(e) => onChangeGuestCount(Number(e.target.value))}
                  className="salon-control mt-1.5 min-h-[44px] w-full rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-soft-white)] px-3 text-sm text-[var(--color-deep-violet)]"
                >
                  {[1, 2, 3, 4].map((count) => (
                    <option key={count} value={count}>
                      {count} {count === 1 ? 'Guest' : 'Guests'}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {isMondaySelected && (
              <p className="rounded-xl border border-[var(--color-error)]/30 bg-[var(--color-error-tint)] px-3 py-2 text-xs font-medium text-[var(--color-error)]">
                Closed Mondays — please pick Tuesday through Sunday.
              </p>
            )}

            <div>
              <label
                htmlFor="booking-stylist"
                className="block text-xs font-bold tracking-[0.08em] uppercase text-[var(--color-ink-muted)]"
              >
                Preferred Stylist
              </label>
              <select
                id="booking-stylist"
                value={preferredStylist}
                onChange={(e) => setPreferredStylist(e.target.value)}
                className="salon-control mt-1.5 min-h-[44px] w-full rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-soft-white)] px-3 text-sm text-[var(--color-deep-violet)]"
              >
                <option value="Any Available Specialist">Any Available Specialist</option>
                {STYLIST_TEAM.map((member) => (
                  <option key={member.id} value={member.name}>
                    {member.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <span className="block text-xs font-bold tracking-[0.08em] uppercase text-[var(--color-ink-muted)]">
                Time Slot
              </span>
              <div className="mt-1.5 grid grid-cols-3 gap-2">
                {TIME_SLOTS.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setTimeSlot(slot)}
                    className={cn(
                      'salon-control min-h-[44px] cursor-pointer rounded-full border px-2 text-xs font-bold',
                      timeSlot === slot
                        ? 'border-[var(--color-orchid)] bg-[var(--color-orchid)] text-[var(--color-soft-white)]'
                        : 'border-[var(--color-border)] bg-[var(--color-soft-white)] text-[var(--color-deep-violet)] hover:border-[var(--color-orchid)]',
                    )}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label
                htmlFor="booking-name"
                className="block text-xs font-bold tracking-[0.08em] uppercase text-[var(--color-ink-muted)]"
              >
                Full Name
              </label>
              <input
                id="booking-name"
                type="text"
                placeholder="e.g., Aarav Kulkarni"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                className="salon-control mt-1.5 min-h-[44px] w-full rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-soft-white)] px-3 text-sm text-[var(--color-deep-violet)] placeholder:text-[var(--color-ink-subtle)]"
              />
            </div>

            <div>
              <label
                htmlFor="booking-phone"
                className="block text-xs font-bold tracking-[0.08em] uppercase text-[var(--color-ink-muted)]"
              >
                Mobile Number
              </label>
              <input
                id="booking-phone"
                type="tel"
                placeholder="+91 98200 00000"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="salon-control mt-1.5 min-h-[44px] w-full rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-soft-white)] px-3 text-sm text-[var(--color-deep-violet)] placeholder:text-[var(--color-ink-subtle)]"
              />
            </div>

            <div>
              <label
                htmlFor="booking-notes"
                className="block text-xs font-bold tracking-[0.08em] uppercase text-[var(--color-ink-muted)]"
              >
                Stylist Notes (Optional)
              </label>
              <textarea
                id="booking-notes"
                rows={2}
                placeholder="Hair texture, bridal trial date, or child age"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="salon-control mt-1.5 w-full rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-soft-white)] p-3 text-sm text-[var(--color-deep-violet)] placeholder:text-[var(--color-ink-subtle)]"
              />
            </div>

            <div className="mt-auto border-t border-[var(--color-border)] pt-4">
              <div className="mb-3 flex items-baseline justify-between">
                <span className="text-xs font-semibold text-[var(--color-ink-muted)]">
                  Estimated Total
                </span>
                <span className="font-display text-3xl font-bold tabular-nums text-[var(--color-deep-violet)]">
                  ₹{totalPrice.toLocaleString('en-IN')}
                </span>
              </div>
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="salon-control flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-full bg-[var(--color-orchid)] px-6 text-xs font-bold tracking-[0.1em] uppercase text-[var(--color-soft-white)] hover:bg-[var(--color-deep-plum)] disabled:cursor-wait disabled:opacity-65"
              >
                {status === 'submitting' ? 'Confirming Chair…' : 'Request Appointment'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
