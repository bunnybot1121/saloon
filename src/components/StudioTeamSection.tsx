import { STUDIO_STANDARDS, STYLIST_TEAM } from '../data/salonData';
import { RevealBlock, WordReveal } from './MotionPrimitives';
import {
  BeautyIllustration,
  OrganicImageReveal,
  WatercolorBackground,
} from './WatercolorBackground';

export function StudioTeamSection() {
  return (
    <section
      id="stylist-team"
      aria-label="Salon interior experience, hygiene standards, and stylist team"
      className="relative scroll-mt-24 overflow-hidden bg-[var(--color-soft-white)] py-[var(--section-pad-y)] text-[var(--color-deep-violet)]"
    >
      <WatercolorBackground variant="pink" className="opacity-65" />

      <div className="relative z-10 mx-auto max-w-[var(--container-max)] px-5 sm:px-8 lg:px-14">
        {/* Top Artistic Beauty Experience Header + Female Side-Profile Illustration */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <div className="mb-4 flex items-center gap-3">
              <BeautyIllustration tool="mirror" className="h-12 w-9" />
              <span className="text-xs font-bold tracking-[0.16em] uppercase text-[var(--color-orchid-hover)]">
                The Salon Experience
              </span>
            </div>

            <h2 className="heading-display font-bold leading-[0.98] tracking-[-0.03em] text-[var(--color-deep-violet)]">
              <WordReveal
                words={[
                  { text: 'Specialists' },
                  { text: 'who' },
                  {
                    text: 'listen',
                    italic: true,
                    className: 'font-italic text-[var(--color-dusty-rose-aa)]',
                  },
                ]}
              />
              <span className="block text-[var(--color-deep-plum)]">
                before reaching for shears.
              </span>
            </h2>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--color-ink-muted)] sm:text-lg">
              Every station inside LM Studio pairs senior creative direction with quiet acoustics,
              hospital-grade hygiene, and true-tone lighting calibrated for accurate hair colour and
              bridal serenity.
            </p>
          </div>

          <div className="relative flex justify-center lg:col-span-5 lg:justify-end">
            <RevealBlock>
              <img
                src="/assets/beauty-editorial/portraits/portrait-side-profile.webp"
                alt="Soft watercolor side-profile illustration of a woman with romantic updo and pink lily"
                loading="lazy"
                decoding="async"
                className="h-auto w-full max-w-[300px] object-contain"
              />
            </RevealBlock>
          </div>
        </div>

        {/* Authentic Studio Interior Photographs (Original Architecture Preserved) */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-stretch">
          <OrganicImageReveal className="lg:col-span-8">
            <figure className="group h-full">
              <div className="overflow-hidden rounded-[var(--radius-frame)] bg-[var(--color-light-lilac)]">
                <img
                  src="/frames_webp/frame_166.webp"
                  alt="LM Studio interior showing scalloped arched mirrors, sconces, and quilted chairs"
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover object-[72%_48%] transition-transform duration-700 ease-[var(--ease-editorial)] group-hover:scale-[1.03]"
                />
              </div>
              <figcaption className="mt-3 flex items-center justify-between text-xs font-semibold text-[var(--color-ink-muted)]">
                <span>Scalloped arched mirrors &amp; warm sconce lighting</span>
                <span className="text-[var(--color-orchid-hover)]">Main Styling Floor</span>
              </figcaption>
            </figure>
          </OrganicImageReveal>

          <OrganicImageReveal delayMs={120} className="lg:col-span-4">
            <figure className="group flex h-full flex-col justify-between">
              <div className="mask-arch overflow-hidden bg-[var(--color-baby-pink)]">
                <img
                  src="/frames_webp/frame_040.webp"
                  alt="Close-up of LM Studio apothecary window shelves and botanical bottles"
                  loading="lazy"
                  className="aspect-[4/4] w-full object-cover object-[62%_64%] transition-transform duration-700 ease-[var(--ease-editorial)] group-hover:scale-[1.04]"
                />
              </div>
              <figcaption className="mt-3 flex items-center justify-between text-xs font-semibold text-[var(--color-ink-muted)]">
                <span>Botanical formulations &amp; apothecary display</span>
                <span className="text-[var(--color-deep-plum)]">Front Window</span>
              </figcaption>
            </figure>
          </OrganicImageReveal>
        </div>

        {/* Lower Editorial Split: Studio Standards + Stylist Team */}
        <div className="mt-16 grid gap-12 border-t border-[var(--color-border)] pt-14 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-5">
            {STUDIO_STANDARDS.map((item) => (
              <div key={item.number} className="flex gap-4">
                <span className="font-italic text-2xl font-semibold italic text-[var(--color-dusty-rose-aa)]">
                  {item.number}
                </span>
                <div>
                  <h3 className="font-display text-2xl font-bold text-[var(--color-deep-violet)]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="divide-y divide-[var(--color-border)] lg:col-span-7 lg:border-l lg:border-[var(--color-border)] lg:pl-12">
            {STYLIST_TEAM.map((member, idx) => (
              <RevealBlock key={member.id} delayMs={idx * 80} className="py-6 first:pt-0 last:pb-0">
                <div className="flex items-start gap-4">
                  <span className="font-display flex size-12 shrink-0 items-center justify-center rounded-full bg-[var(--color-lavender)]/70 text-lg font-bold text-[var(--color-deep-violet)]">
                    {member.initials}
                  </span>
                  <div>
                    <p className="text-xs font-bold tracking-[0.1em] uppercase text-[var(--color-orchid-hover)]">
                      {member.role} · {member.experience}
                    </p>
                    <h3 className="font-display mt-1 text-2xl font-bold text-[var(--color-deep-violet)] sm:text-3xl">
                      {member.name}
                    </h3>
                    <p className="mt-1.5 max-w-lg text-sm leading-relaxed text-[var(--color-ink-muted)]">
                      {member.specialty}
                    </p>
                  </div>
                </div>
              </RevealBlock>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
