import { useState } from 'react';
import {
  SALON_SERVICES,
  SERVICE_CATEGORIES,
  type SalonService,
  type ServiceCategoryId,
} from '../data/salonData';
import { cn } from '../utils/cn';
import { MagneticButton, WordReveal } from './MotionPrimitives';
import { RefreshRestyleRenewSticker } from './SalonStickers';
import {
  BeautyIllustration,
  WatercolorBackground,
  type BeautyToolId,
} from './WatercolorBackground';

interface ServiceMenuSectionProps {
  onBookService: (service: SalonService) => void;
}

const CATEGORY_TOOLS: Record<ServiceCategoryId, BeautyToolId> = {
  haircuts: 'hairdryer',
  colour: 'comb-brush',
  bridal: 'perfume-lavender',
  grooming: 'chair',
  kids: 'scissors',
};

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
  const categoryTool = CATEGORY_TOOLS[activeCategory];

  return (
    <section
      id="service-menu"
      aria-label="Service menu and transparent pricing"
      className="relative scroll-mt-24 overflow-hidden bg-[var(--color-soft-white)] py-[var(--section-pad-y)] text-[var(--color-deep-violet)]"
    >
      {/* Lavender & Soft White Watercolor Cloud Canvas */}
      <WatercolorBackground variant="lavender" className="opacity-75" />

      <div className="relative z-10 mx-auto max-w-[var(--container-max)] px-5 sm:px-8 lg:px-14">
        {/* Top Editorial Header */}
        <div className="flex flex-col gap-6 border-b border-[var(--color-border)] pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold tracking-[0.16em] uppercase text-[var(--color-orchid-hover)]">
                The Beauty Menu
              </span>
            </div>

            <h2 className="heading-display mt-3 font-bold leading-[0.98] tracking-[-0.03em] text-[var(--color-deep-violet)]">
              <WordReveal
                words={[
                  { text: 'Crafted' },
                  { text: 'for' },
                  {
                    text: 'women,',
                    italic: true,
                    className: 'font-italic text-[var(--color-dusty-rose-aa)]',
                  },
                ]}
              />
              <span className="block">
                <span className="font-italic font-semibold italic text-[var(--color-deep-plum)]">
                  men
                </span>{' '}
                &amp; children.
              </span>
            </h2>
          </div>

          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <p className="max-w-md text-sm leading-relaxed text-[var(--color-ink-muted)] sm:text-base">
              Every appointment opens with a thoughtful texture and lifestyle consultation. Transparent
              pricing with botanical finishing care included.
            </p>
            <RefreshRestyleRenewSticker className="hidden shrink-0 sm:inline-flex" />
          </div>
        </div>

        {/* Clean Underline Category Tabs */}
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
                  'relative min-h-[44px] cursor-pointer pb-2 text-sm font-semibold tracking-[0.04em] transition-colors',
                  selected
                    ? 'text-[var(--color-orchid-hover)]'
                    : 'text-[var(--color-ink-muted)] hover:text-[var(--color-deep-violet)]',
                )}
              >
                <span>{category.label}</span>
                {selected && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[2.5px] bg-[var(--color-orchid)]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Interactive Split Beauty Menu: Left Editorial Female Portrait + Category Tool | Right Service Rows */}
        <div
          id="service-menu-panel"
          role="tabpanel"
          aria-labelledby={`menu-tab-${activeCategory}`}
          className="mt-10 grid gap-12 lg:grid-cols-12 lg:items-start"
        >
          {/* Desktop Left Sticky Beauty Portrait & Selected Ritual Preview */}
          <div className="hidden lg:sticky lg:top-24 lg:col-span-5 lg:block">
            <div className="relative">
              <div className="relative mx-auto flex items-end justify-center pt-2">
                <img
                  src="/assets/beauty-editorial/portraits/portrait-flowing-hair.webp"
                  alt="Editorial watercolor illustration of a woman with flowing glossy wavy hair"
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-full max-w-[350px] object-contain"
                />
                <div className="absolute right-0 bottom-4 z-20 size-28 transition-all duration-300">
                  <BeautyIllustration
                    key={categoryTool}
                    tool={categoryTool}
                    className="size-full object-contain drop-shadow-[0_10px_18px_rgba(48,36,63,0.12)]"
                  />
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between gap-4 border-t border-[var(--color-border)] pt-5">
                <div>
                  <p className="text-xs font-bold tracking-[0.12em] uppercase text-[var(--color-orchid-hover)]">
                    {previewService.durationMins} mins · ₹
                    {previewService.priceInr.toLocaleString('en-IN')}
                  </p>
                  <p className="font-display mt-1 text-xl font-bold text-[var(--color-deep-violet)]">
                    {previewService.name}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                    {previewService.includes}.
                  </p>
                </div>

                <div className="mask-arch size-20 shrink-0 overflow-hidden bg-[var(--color-baby-pink)]">
                  <img
                    src={previewService.previewFrame}
                    alt={`${previewService.name} preview`}
                    style={{ objectPosition: previewService.previewPosition }}
                    className="size-full object-cover"
                  />
                </div>
              </div>

              <div className="mt-5">
                <MagneticButton
                  type="button"
                  onClick={() => onBookService(previewService)}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[var(--color-orchid)] px-6 text-sm font-semibold text-[var(--color-soft-white)] hover:bg-[var(--color-deep-plum)]"
                >
                  <span>Book {previewService.shortLabel}</span>
                </MagneticButton>
              </div>
            </div>
          </div>

          {/* Right Editorial Service Menu List */}
          <div className="divide-y divide-[var(--color-border)] lg:col-span-7">
            {visibleServices.map((service, idx) => {
              const isFocused = service.id === previewService.id;
              const isMobileExpanded = expandedMobileId === service.id;

              return (
                <div
                  key={service.id}
                  onMouseEnter={() => setFocusedServiceId(service.id)}
                  onFocus={() => setFocusedServiceId(service.id)}
                  className={cn(
                    'rounded-2xl px-3 py-6 transition-colors duration-300 first:pt-2 sm:px-5 lg:py-8',
                    isFocused && 'lg:bg-[var(--color-baby-pink)]/45',
                  )}
                >
                  {/* Desktop Row */}
                  <div className="hidden lg:block">
                    <div className="flex items-baseline justify-between gap-6">
                      <div className="flex items-baseline gap-4">
                        <span className="font-italic text-2xl font-semibold italic text-[var(--color-dusty-rose-aa)]">
                          0{idx + 1}
                        </span>
                        <h3
                          className={cn(
                            'font-display heading-service font-semibold leading-tight transition-colors duration-200',
                            isFocused
                              ? 'italic text-[var(--color-deep-plum)]'
                              : 'text-[var(--color-deep-violet)]',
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
                        <span className="font-display text-2xl font-bold tabular-nums text-[var(--color-deep-violet)]">
                          ₹{service.priceInr.toLocaleString('en-IN')}
                        </span>
                        <button
                          type="button"
                          onClick={() => onBookService(service)}
                          className="editorial-link min-h-[44px] cursor-pointer text-sm font-semibold text-[var(--color-orchid-hover)] hover:text-[var(--color-deep-plum)]"
                        >
                          Book →
                        </button>
                      </div>
                    </div>

                    <div className="mt-2.5 flex flex-wrap items-center gap-4 pl-9 text-sm text-[var(--color-ink-muted)]">
                      <span>{service.includes}</span>
                      <span className="text-xs font-bold tabular-nums text-[var(--color-deep-plum)]">
                        · {service.durationMins} mins
                      </span>
                      {service.popular && (
                        <span className="inline-flex items-center rounded-full bg-[var(--color-lavender)]/75 px-2.5 py-0.5 text-[11px] font-bold text-[var(--color-deep-violet)]">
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
                        <div className="flex items-center gap-2 text-xs font-bold text-[var(--color-orchid-hover)]">
                          <span>0{idx + 1}</span>
                          <span>· {service.durationMins} mins</span>
                          {service.popular && <span>· Guest Favorite</span>}
                        </div>
                        <h3 className="font-display mt-1 text-2xl font-semibold leading-snug text-[var(--color-deep-violet)]">
                          {service.name}
                        </h3>
                      </div>

                      <div className="flex shrink-0 items-center gap-3">
                        <span className="font-display text-xl font-bold tabular-nums text-[var(--color-deep-violet)]">
                          ₹{service.priceInr.toLocaleString('en-IN')}
                        </span>
                        <span
                          aria-hidden="true"
                          className="text-lg font-bold text-[var(--color-deep-plum)]"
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
                          className="salon-control inline-flex min-h-[44px] cursor-pointer items-center rounded-full bg-[var(--color-orchid)] px-5 text-xs font-semibold text-[var(--color-soft-white)]"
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
