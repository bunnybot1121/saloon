import { useState } from 'react';
import {
  SALON_SERVICES,
  SERVICE_CATEGORIES,
  type SalonService,
  type ServiceCategoryId,
} from '../data/salonData';
import { cn } from '../utils/cn';
import { MagneticButton, WordReveal } from './MotionPrimitives';
import { BrushDoodle, CombDoodle, SparkleAccent } from './SalonArt';

interface ServiceMenuSectionProps {
  onBookService: (service: SalonService) => void;
}

export function ServiceMenuSection({ onBookService }: ServiceMenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategoryId>('haircuts');
  const visibleServices = SALON_SERVICES.filter(
    (service) => service.category === activeCategory,
  );
  const [focusedServiceId, setFocusedServiceId] = useState<string>(visibleServices[0].id);
  const [expandedMobileId, setExpandedMobileId] = useState<string | null>(visibleServices[0].id);

  const handleSelectCategory = (catId: ServiceCategoryId) => {
    setActiveCategory(catId);
    const first = SALON_SERVICES.find((s) => s.category === catId);
    if (first) {
      setFocusedServiceId(first.id);
      setExpandedMobileId(first.id);
    }
  };

  const previewService =
    visibleServices.find((s) => s.id === focusedServiceId) ?? visibleServices[0];

  return (
    <section
      id="service-menu"
      aria-label="Service menu and transparent pricing"
      className="relative scroll-mt-16 border-t border-[var(--color-border)] bg-[var(--color-lilac-tint)] py-[var(--section-pad-y)] text-[var(--color-cherry)]"
    >
      <div className="mx-auto max-w-[var(--container-max)] px-5 sm:px-8 lg:px-14">
        {/* Top Editorial Header */}
        <div className="flex flex-col gap-8 border-b border-[var(--color-border)] pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex items-center gap-3 text-[var(--color-coral-btn)]">
              <CombDoodle className="h-6 w-14" />
              <span className="text-xs font-bold tracking-[0.16em] uppercase">
                The Beauty Menu
              </span>
            </div>

            <h2 className="heading-display mt-3 font-extrabold leading-[0.98] tracking-[-0.03em] text-[var(--color-cherry)]">
              <WordReveal
                words={[
                  { text: 'Crafted' },
                  { text: 'for' },
                  { text: 'women,', italic: true, className: 'text-[var(--color-coral)]' },
                ]}
              />
              <span className="block">
                <span className="font-display italic font-medium text-[var(--color-teal)]">
                  men
                </span>{' '}
                &amp; children.
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[var(--color-ink-muted)] sm:text-base">
            Every appointment begins with a five-minute texture and lifestyle consultation. Prices
            include clarifying wash, botanical finish, and transparent studio care.
          </p>
        </div>

        {/* Clean Underline Category Filter */}
        <div
          role="tablist"
          aria-label="Service categories"
          className="mt-8 flex flex-wrap gap-x-7 gap-y-2 border-b border-[var(--color-border)] pb-4"
        >
          {SERVICE_CATEGORIES.map((category) => {
            const selected = category.id === activeCategory;
            return (
              <button
                key={category.id}
                id={`menu-tab-${category.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls="service-menu-panel"
                onClick={() => handleSelectCategory(category.id)}
                className={cn(
                  'relative min-h-[44px] cursor-pointer pb-2 text-xs font-bold tracking-[0.1em] uppercase transition-colors sm:text-sm',
                  selected
                    ? 'text-[var(--color-coral-btn)]'
                    : 'text-[var(--color-ink-muted)] hover:text-[var(--color-cherry)]',
                )}
              >
                <span>{category.label}</span>
                {selected && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[2.5px] bg-[var(--color-coral)]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Interactive Split Beauty Menu */}
        <div
          id="service-menu-panel"
          role="tabpanel"
          aria-labelledby={`menu-tab-${activeCategory}`}
          className="mt-10 grid gap-12 lg:grid-cols-12 lg:items-start"
        >
          {/* Desktop Left Sticky Visual Preview Stage */}
          <div className="hidden lg:sticky lg:top-28 lg:col-span-5 lg:block">
            <div className="relative">
              <div className="mask-arch aspect-[4/5] max-h-[430px] w-full overflow-hidden bg-[var(--color-cream)]">
                <img
                  key={previewService.id}
                  src={previewService.previewFrame}
                  alt={`${previewService.name} — LM Studio salon interior view`}
                  style={{ objectPosition: previewService.previewPosition }}
                  className="h-full w-full object-cover transition-transform duration-700"
                />
              </div>

              <div className="mt-6 flex items-start justify-between gap-4 border-t border-[var(--color-border)] pt-5">
                <div>
                  <p className="text-xs font-bold tracking-[0.14em] uppercase text-[var(--color-coral-btn)]">
                    {previewService.durationMins} mins · Starting at ₹
                    {previewService.priceInr.toLocaleString('en-IN')}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                    {previewService.includes}
                  </p>
                </div>
                <BrushDoodle className="size-10 shrink-0 text-[var(--color-cherry)]" />
              </div>

              <div className="mt-5">
                <MagneticButton
                  type="button"
                  onClick={() => onBookService(previewService)}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[var(--color-coral-btn)] px-6 text-xs font-bold tracking-[0.1em] uppercase text-[var(--color-cream)] hover:bg-[var(--color-cherry)]"
                >
                  <span>Book {previewService.shortLabel}</span>
                </MagneticButton>
              </div>
            </div>
          </div>

          {/* Right Editorial Ruled Service List */}
          <div className="divide-y divide-[var(--color-border)] lg:col-span-7">
            {visibleServices.map((service, idx) => {
              const isFocused = service.id === previewService.id;
              const isMobileExpanded = expandedMobileId === service.id;

              return (
                <div
                  key={service.id}
                  onMouseEnter={() => setFocusedServiceId(service.id)}
                  onFocus={() => setFocusedServiceId(service.id)}
                  className="py-6 first:pt-0 lg:py-8"
                >
                  {/* Desktop Row */}
                  <div className="hidden lg:block">
                    <div className="flex items-baseline justify-between gap-6">
                      <div className="flex items-baseline gap-4">
                        <span className="font-display text-xl italic text-[var(--color-coral)]">
                          0{idx + 1}
                        </span>
                        <h3
                          className={cn(
                            'font-display heading-service font-semibold leading-tight transition-colors duration-200',
                            isFocused
                              ? 'italic text-[var(--color-coral-btn)]'
                              : 'text-[var(--color-cherry)]',
                          )}
                        >
                          <button
                            type="button"
                            onClick={() => setFocusedServiceId(service.id)}
                            className="cursor-pointer text-left"
                          >
                            {service.name}
                          </button>
                        </h3>
                      </div>

                      <div className="flex shrink-0 items-baseline gap-5">
                        <span className="font-display text-2xl font-bold tabular-nums text-[var(--color-cherry)]">
                          ₹{service.priceInr.toLocaleString('en-IN')}
                        </span>
                        <button
                          type="button"
                          onClick={() => onBookService(service)}
                          className="editorial-link min-h-[44px] cursor-pointer text-xs font-bold tracking-[0.12em] uppercase text-[var(--color-cherry)] hover:text-[var(--color-coral-btn)]"
                        >
                          Book →
                        </button>
                      </div>
                    </div>

                    <div className="mt-2.5 flex flex-wrap items-center gap-4 pl-9 text-sm text-[var(--color-ink-muted)]">
                      <span>{service.includes}</span>
                      <span className="text-xs font-bold tabular-nums text-[var(--color-teal)]">
                        · {service.durationMins} mins
                      </span>
                      {service.popular && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[var(--color-butter)] px-2.5 py-0.5 text-[11px] font-bold text-[var(--color-cherry)]">
                          <SparkleAccent className="size-3 text-[var(--color-coral)]" />
                          Guest Favorite
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Mobile / Tablet Accessible Expandable Row */}
                  <div className="lg:hidden">
                    <button
                      type="button"
                      aria-expanded={isMobileExpanded}
                      onClick={() =>
                        setExpandedMobileId(isMobileExpanded ? null : service.id)
                      }
                      className="flex min-h-[48px] w-full cursor-pointer items-center justify-between gap-4 text-left"
                    >
                      <div>
                        <div className="flex items-center gap-2 text-xs font-bold text-[var(--color-coral-btn)]">
                          <span>0{idx + 1}</span>
                          <span>· {service.durationMins} mins</span>
                          {service.popular && <span>· Guest Favorite</span>}
                        </div>
                        <h3 className="font-display mt-1 text-2xl font-semibold leading-snug text-[var(--color-cherry)]">
                          {service.name}
                        </h3>
                      </div>

                      <div className="flex shrink-0 items-center gap-3">
                        <span className="font-display text-xl font-bold tabular-nums text-[var(--color-cherry)]">
                          ₹{service.priceInr.toLocaleString('en-IN')}
                        </span>
                        <span
                          aria-hidden="true"
                          className="text-lg font-bold text-[var(--color-cherry)]"
                        >
                          {isMobileExpanded ? '−' : '+'}
                        </span>
                      </div>
                    </button>

                    {isMobileExpanded && (
                      <div className="mt-3 space-y-4 pl-1">
                        <p className="text-sm leading-relaxed text-[var(--color-ink-muted)]">
                          {service.includes}.
                        </p>
                        <button
                          type="button"
                          onClick={() => onBookService(service)}
                          className="salon-control inline-flex min-h-[44px] cursor-pointer items-center rounded-full bg-[var(--color-coral-btn)] px-5 text-xs font-bold tracking-[0.1em] uppercase text-[var(--color-cream)]"
                        >
                          Book {service.shortLabel}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
